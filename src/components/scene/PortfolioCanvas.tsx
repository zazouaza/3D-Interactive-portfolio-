import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { computeSceneChoreography } from '../../utils/choreography';
import { ObsidianMonolith } from './ObsidianMonolith';
import { ParticleTerrain } from './ParticleTerrain';
import { GlassEnclosureCube } from './GlassEnclosureCube';
import { VolumetricRays } from './VolumetricRays';

export interface PortfolioCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

interface SceneRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

function SoftwareGlPacer({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    if (!isSoftwareGl) return;
    let alive = true;
    let timerId = 0;

    const scheduleNext = () => {
      if (!alive) return;
      const context = gl.getContext() as WebGL2RenderingContext;
      const sync = context.fenceSync ? context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      context.flush?.();

      const poll = () => {
        if (!alive) {
          if (sync && context.deleteSync) context.deleteSync(sync);
          return;
        }
        const status = sync && context.getSyncParameter ? context.getSyncParameter(sync, context.SYNC_STATUS) : context.SIGNALED;
        if (sync && status === context.UNSIGNALED) {
          timerId = window.setTimeout(poll, 8);
        } else {
          if (sync && context.deleteSync) context.deleteSync(sync);
          timerId = window.setTimeout(() => {
            if (!alive) return;
            invalidate();
            scheduleNext();
          }, 90);
        }
      };

      timerId = window.setTimeout(poll, 8);
    };

    invalidate();
    scheduleNext();

    const onScrollOrResize = () => invalidate();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      alive = false;
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [gl, invalidate, isSoftwareGl]);

  return null;
}

function SceneRig({ scrollProgressRef, isSoftwareGl, reducedMotion }: SceneRigProps) {
  const monolithGroupRef = useRef<THREE.Group>(null);
  const cubePosRef = useRef<[number, number, number]>([0, 0, 0]);
  const particleOpacityRef = useRef(0);
  const particleRiseRef = useRef(-2.4);
  const particleAmpRef = useRef(0.32);
  const cubeOpacityRef = useRef(0);
  const cubeScaleRef = useRef(0.55);
  const cubeDissolveRef = useRef(0);
  const rayIntensityRef = useRef(1.0);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const { camera, size } = useThree();

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerOffset.current.x = nx * 0.14;
      pointerOffset.current.y = -ny * 0.08;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    const isCompact = size.width < 900;
    const target = computeSceneChoreography(scrollProgressRef.current, isCompact);

    cubePosRef.current = target.cubePos;
    particleOpacityRef.current = target.particleOpacity;
    particleRiseRef.current = target.particleRise;
    particleAmpRef.current = target.particleWaveAmp;
    cubeOpacityRef.current = target.cubeOpacity;
    cubeScaleRef.current = target.cubeScale;
    cubeDissolveRef.current = target.cubeDissolve;
    rayIntensityRef.current = target.rayIntensity;

    if (monolithGroupRef.current) {
      const m = monolithGroupRef.current;
      const floatY = reducedMotion ? 0 : Math.sin(performance.now() * 0.0012) * 0.05;

      m.position.x = THREE.MathUtils.damp(m.position.x, target.monolithPos[0], 8, dt);
      m.position.y = THREE.MathUtils.damp(m.position.y, target.monolithPos[1] + floatY, 8, dt);
      m.position.z = THREE.MathUtils.damp(m.position.z, target.monolithPos[2], 8, dt);

      m.rotation.x = THREE.MathUtils.damp(
        m.rotation.x,
        target.monolithRotOffset[0] + pointerOffset.current.y,
        7,
        dt,
      );
      m.rotation.z = THREE.MathUtils.damp(
        m.rotation.z,
        target.monolithRotOffset[2] - pointerOffset.current.x * 0.5,
        7,
        dt,
      );

      const s = THREE.MathUtils.damp(m.scale.x, target.monolithScale, 8, dt);
      m.scale.setScalar(s);
    }

    camera.position.z = THREE.MathUtils.damp(camera.position.z, target.cameraZ, 7, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerOffset.current.x * 0.5, 5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerOffset.current.y * 0.4, 5, dt);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fogExp2 attach="fog" args={['#050505', 0.055]} />

      {/* Warm/cool balanced studio lighting + crisp rim definition */}
      <hemisphereLight args={['#f1f5f9', '#18181b', 0.72]} />
      <directionalLight position={[4.2, 5.5, 4.8]} intensity={2.6} color="#fffaf0" />
      <directionalLight position={[-5.5, 1.5, -2.5]} intensity={2.35} color="#e2e8f0" />
      <directionalLight position={[3.2, -3.8, 2.8]} intensity={1.85} color="#f1f5f9" />
      <spotLight
        position={[0, 8, 2]}
        angle={0.45}
        penumbra={0.85}
        intensity={4.2}
        color="#ffffff"
      />

      {/* Zero-dependency procedural studio environment map */}
      <Environment resolution={isSoftwareGl ? 64 : 256}>
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#ffffff"
          position={[0, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[7, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#f1f5f9"
          position={[-5, 0.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[2.5, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#f8fafc"
          position={[5, -1, 1.5]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[2.5, 8, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#cbd5e1"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
        />
      </Environment>

      <VolumetricRays intensityRef={rayIntensityRef} reducedMotion={reducedMotion} />
      <ObsidianMonolith groupRef={monolithGroupRef} reducedMotion={reducedMotion} />
      <GlassEnclosureCube
        posRef={cubePosRef}
        opacityRef={cubeOpacityRef}
        scaleRef={cubeScaleRef}
        dissolveRef={cubeDissolveRef}
        isSoftwareGl={isSoftwareGl}
        reducedMotion={reducedMotion}
      />
      <ParticleTerrain
        opacityRef={particleOpacityRef}
        riseRef={particleRiseRef}
        ampRef={particleAmpRef}
        reducedMotion={reducedMotion}
      />
      <SoftwareGlPacer isSoftwareGl={isSoftwareGl} />
    </>
  );
}

export function PortfolioCanvas({
  scrollProgressRef,
  isSoftwareGl,
  reducedMotion,
}: PortfolioCanvasProps) {
  const [contextLost, setContextLost] = useState(false);

  return (
    <div
      data-testid="three-canvas-container"
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      {contextLost ? (
        <div className="w-full h-full bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),#050505_65%)]" />
      ) : (
        <Canvas
          frameloop={isSoftwareGl ? 'demand' : 'always'}
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 60 }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => setContextLost(false);
            canvas.addEventListener('webglcontextlost', handleLost);
            canvas.addEventListener('webglcontextrestored', handleRestored);
          }}
        >
          <SceneRig
            scrollProgressRef={scrollProgressRef}
            isSoftwareGl={isSoftwareGl}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </div>
  );
}
