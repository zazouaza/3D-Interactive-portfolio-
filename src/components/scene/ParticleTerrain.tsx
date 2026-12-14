import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export interface ParticleTerrainProps {
  opacityRef: React.MutableRefObject<number>;
  riseRef: React.MutableRefObject<number>;
  ampRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const COLS = 84;
const ROWS = 58;

export function ParticleTerrain({
  opacityRef,
  riseRef,
  ampRef,
  reducedMotion,
}: ParticleTerrainProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);

    const width = 20;
    const depth = 13;

    let idx = 0;
    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        const u = ix / (COLS - 1) - 0.5;
        const v = iz / (ROWS - 1) - 0.5;
        positions[idx * 3] = u * width;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = v * depth;
        seeds[idx] = ((ix * 73 + iz * 139) % 100) / 100;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uAmplitude: { value: 0.42 },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        uniform float uAmplitude;
        varying float vElevation;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float waveA = sin(pos.x * 0.52 + uTime * 1.15) * cos(pos.z * 0.48 - uTime * 0.85);
          float waveB = sin((pos.x + pos.z) * 0.35 - uTime * 0.7) * 0.55;
          float crest = (waveA + waveB) * uAmplitude;
          pos.y += crest;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float distFade = clamp(1.0 - (-mvPosition.z / 20.0), 0.25, 1.0);
          float edgeFade = smoothstep(10.0, 5.0, abs(pos.x)) * smoothstep(6.5, 2.5, abs(pos.z));
          vElevation = clamp((crest / max(uAmplitude, 0.01)) * 0.5 + 0.5, 0.0, 1.0);
          vAlpha = distFade * edgeFade * (0.55 + 0.45 * aSeed);

          gl_PointSize = clamp((28.0 / max(-mvPosition.z, 1.0)) * (0.85 + 0.65 * vElevation), 2.2, 6.8);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying float vElevation;
        varying float vAlpha;

        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float radial = smoothstep(0.5, 0.06, d);
          vec3 lowTone = vec3(0.55, 0.58, 0.65);
          vec3 highTone = vec3(1.0, 1.0, 1.0);
          vec3 color = mix(lowTone, highTone, vElevation);
          gl_FragColor = vec4(color, radial * vAlpha * uOpacity);
        }
      `,
    });

    return { geometry: geo, material: mat };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    if (!reducedMotion) {
      material.uniforms.uTime.value += dt;
    }
    material.uniforms.uOpacity.value = opacityRef.current;
    material.uniforms.uAmplitude.value = ampRef.current;

    if (pointsRef.current) {
      pointsRef.current.position.y = THREE.MathUtils.damp(
        pointsRef.current.position.y,
        riseRef.current,
        6,
        dt,
      );
      pointsRef.current.visible = opacityRef.current > 0.005;
    }
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={material}
      position={[0, -2.2, -1.2]}
      rotation={[0.14, 0, 0]}
      frustumCulled={false}
    />
  );
}
