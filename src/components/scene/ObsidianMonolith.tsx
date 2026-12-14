import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export interface ObsidianMonolithProps {
  groupRef: React.RefObject<THREE.Group | null>;
  reducedMotion: boolean;
}

const FRAGMENT_COUNT = 34;

function createMineralTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  // Base dark obsidian gradient
  const grad = cCtx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#191b20');
  grad.addColorStop(0.45, '#2b2e36');
  grad.addColorStop(0.75, '#15171c');
  grad.addColorStop(1, '#262930');
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#484848';
  rCtx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random helper for crisp grey/white crystalline fragments & veins
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Mottled mineral clouds
  for (let i = 0; i < 180; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 14 + rand() * 52;
    const tone = Math.floor(45 + rand() * 145);
    const alpha = 0.04 + rand() * 0.12;
    const g = cCtx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${tone}, ${tone + 3}, ${tone + 8}, ${alpha})`);
    g.addColorStop(1, 'rgba(20, 22, 26, 0)');
    cCtx.fillStyle = g;
    cCtx.beginPath();
    cCtx.arc(x, y, radius, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Sharp grey & white angular mineral fragments embedded in the obsidian surface
  for (let i = 0; i < 220; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 2 + rand() * 11;
    const sides = 3 + Math.floor(rand() * 3);
    const isBrightWhite = rand() > 0.72;
    const v = isBrightWhite ? Math.floor(205 + rand() * 50) : Math.floor(110 + rand() * 80);
    const alpha = isBrightWhite ? 0.35 + rand() * 0.45 : 0.18 + rand() * 0.32;

    cCtx.fillStyle = `rgba(${v}, ${v}, ${Math.min(255, v + 6)}, ${alpha})`;
    rCtx.fillStyle = isBrightWhite ? 'rgba(220,220,220,0.45)' : 'rgba(130,130,130,0.35)';

    cCtx.beginPath();
    rCtx.beginPath();
    const rot = rand() * Math.PI * 2;
    for (let s = 0; s < sides; s++) {
      const a = rot + (s / sides) * Math.PI * 2;
      const rad = r * (0.65 + rand() * 0.6);
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (s === 0) {
        cCtx.moveTo(px, py);
        rCtx.moveTo(px, py);
      } else {
        cCtx.lineTo(px, py);
        rCtx.lineTo(px, py);
      }
    }
    cCtx.closePath();
    rCtx.closePath();
    cCtx.fill();
    rCtx.fill();
  }

  // Fine white hairline fracture veins
  for (let i = 0; i < 28; i++) {
    let x = rand() * size;
    let y = rand() * size;
    cCtx.strokeStyle = `rgba(240, 244, 250, ${0.14 + rand() * 0.24})`;
    cCtx.lineWidth = 0.7 + rand() * 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    const steps = 4 + Math.floor(rand() * 5);
    for (let k = 0; k < steps; k++) {
      x += (rand() - 0.5) * 48;
      y += (rand() - 0.35) * 56;
      cCtx.lineTo(x, y);
    }
    cCtx.stroke();
  }

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.ClampToEdgeWrapping;
  colorTex.needsUpdate = true;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.wrapS = THREE.RepeatWrapping;
  roughTex.wrapT = THREE.ClampToEdgeWrapping;
  roughTex.needsUpdate = true;

  return { colorTex, roughTex };
}

export function ObsidianMonolith({ groupRef, reducedMotion }: ObsidianMonolithProps) {
  const innerSpinRef = useRef<THREE.Group>(null);
  const fragmentsRef = useRef<THREE.InstancedMesh>(null);

  const {
    hullGeometry,
    seamGeometry,
    fragmentGeo,
    colorTex,
    roughTex,
    fragmentStates,
  } = useMemo(() => {
    // Graceful organic sculpted pod/seed monolith silhouette matching reference
    const profile: THREE.Vector2[] = [];
    const steps = 36;
    const halfH = 1.52;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (bottom) -> 1 (top)
      const y = (t - 0.5) * 2 * halfH;
      // Asymmetric vesica/pod curve: slightly fuller above center, tapering smoothly to refined tips
      const normY = (t - 0.5) * 2; // -1..1
      const baseCurve = Math.pow(Math.max(0, 1 - normY * normY), 0.62);
      const shoulder = 1 + 0.1 * Math.sin(normY * Math.PI * 0.8);
      const r = Math.max(0.0, 0.72 * baseCurve * shoulder);
      profile.push(new THREE.Vector2(r, y));
    }

    const hull = new THREE.LatheGeometry(profile, 48);
    hull.computeVertexNormals();

    // Subtle recessed machined equatorial accent ring for composite multi-part detail
    const seamProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.71, -0.018),
      new THREE.Vector2(0.745, -0.01),
      new THREE.Vector2(0.745, 0.01),
      new THREE.Vector2(0.71, 0.018),
    ];
    const seam = new THREE.LatheGeometry(seamProfile, 48);
    seam.computeVertexNormals();

    // Fine faceted shard geometry for delicate floating grey & white fragments
    const frag = new THREE.OctahedronGeometry(0.026, 0);

    const { colorTex: cTex, roughTex: rTex } = createMineralTextures();

    // Deterministic orbital fragment seeds
    const states = Array.from({ length: FRAGMENT_COUNT }, (_, i) => {
      const angle = (i / FRAGMENT_COUNT) * Math.PI * 2 + (i % 3) * 0.4;
      const radius = 0.85 + ((i * 37) % 100) / 100 * 0.62;
      const y = (((i * 53) % 100) / 100 - 0.5) * 2.8;
      const scale = 0.45 + ((i * 19) % 100) / 100 * 0.95;
      const speed = 0.14 + ((i * 13) % 100) / 100 * 0.25;
      const isWhite = i % 3 === 0;
      return { angle, radius, y, scale, speed, isWhite, phase: i * 0.7 };
    });

    return {
      hullGeometry: hull,
      seamGeometry: seam,
      fragmentGeo: frag,
      colorTex: cTex,
      roughTex: rTex,
      fragmentStates: states,
    };
  }, []);

  useEffect(() => {
    if (!fragmentsRef.current) return;
    const mesh = fragmentsRef.current;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < FRAGMENT_COUNT; i++) {
      const st = fragmentStates[i];
      dummy.position.set(
        Math.cos(st.angle) * st.radius,
        st.y,
        Math.sin(st.angle) * st.radius,
      );
      dummy.rotation.set(st.phase, st.phase * 1.3, st.phase * 0.7);
      dummy.scale.set(st.scale, st.scale * 1.35, st.scale * 0.6);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      color.set(st.isWhite ? '#f4f4f5' : '#8c939e');
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();

    return () => {
      colorTex.dispose();
      roughTex.dispose();
      hullGeometry.dispose();
      seamGeometry.dispose();
      fragmentGeo.dispose();
    };
  }, [fragmentStates, colorTex, roughTex, hullGeometry, seamGeometry, fragmentGeo]);

  // Pre-allocated scratch object for zero-GC animation
  const scratchObj = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (innerSpinRef.current && !reducedMotion) {
      innerSpinRef.current.rotation.y += dt * 0.22;
    }
    if (fragmentsRef.current && !reducedMotion) {
      const t = state.clock.elapsedTime;
      const mesh = fragmentsRef.current;
      for (let i = 0; i < FRAGMENT_COUNT; i++) {
        const st = fragmentStates[i];
        const a = st.angle + t * st.speed;
        const bob = Math.sin(t * 0.9 + st.phase) * 0.09;
        scratchObj.position.set(
          Math.cos(a) * st.radius,
          st.y + bob,
          Math.sin(a) * st.radius,
        );
        scratchObj.rotation.set(
          st.phase + t * 0.4,
          st.phase * 1.3 + t * 0.55,
          st.phase * 0.7,
        );
        scratchObj.scale.set(st.scale, st.scale * 1.35, st.scale * 0.6);
        scratchObj.updateMatrix();
        mesh.setMatrixAt(i, scratchObj.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} name="obsidian-monolith">
      <group ref={innerSpinRef}>
        {/* 1. Primary Sculpted Obsidian & Grey/White Fragmented Monolith */}
        <mesh geometry={hullGeometry}>
          <meshPhysicalMaterial
            color="#ffffff"
            map={colorTex}
            roughnessMap={roughTex}
            bumpMap={roughTex}
            bumpScale={0.028}
            roughness={0.44}
            metalness={0.5}
            clearcoat={0.68}
            clearcoatRoughness={0.22}
            sheen={0.75}
            sheenRoughness={0.4}
            sheenColor="#d4d8e0"
            reflectivity={0.85}
          />
        </mesh>

        {/* 2. Subtle Machined Satin-Silver Equatorial Inlay */}
        <mesh geometry={seamGeometry} position={[0, 0.06, 0]}>
          <meshStandardMaterial
            color="#d4d4d8"
            roughness={0.22}
            metalness={0.95}
          />
        </mesh>

        {/* 3. Subtle Lower & Upper Mineral Rim Collars */}
        <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.535, 0.008, 12, 48]} />
          <meshStandardMaterial color="#e4e4e7" roughness={0.18} metalness={0.96} />
        </mesh>
        <mesh position={[0, -0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.48, 0.008, 12, 48]} />
          <meshStandardMaterial color="#a1a1aa" roughness={0.25} metalness={0.92} />
        </mesh>
      </group>

      {/* 4. Orbiting Grey & White Mineral/Crystalline Fragments */}
      <instancedMesh
        ref={fragmentsRef}
        args={[fragmentGeo, undefined, FRAGMENT_COUNT]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.28}
          metalness={0.45}
          emissive="#e4e4e7"
          emissiveIntensity={0.22}
        />
      </instancedMesh>
    </group>
  );
}
