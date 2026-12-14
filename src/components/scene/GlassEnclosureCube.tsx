import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export interface GlassEnclosureCubeProps {
  posRef: React.MutableRefObject<[number, number, number]>;
  opacityRef: React.MutableRefObject<number>;
  scaleRef: React.MutableRefObject<number>;
  dissolveRef: React.MutableRefObject<number>;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

const CORNER_OFFSETS: [number, number, number][] = [
  [-1, -1, -1],
  [1, -1, -1],
  [-1, 1, -1],
  [1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [-1, 1, 1],
  [1, 1, 1],
];

export function GlassEnclosureCube({
  posRef,
  opacityRef,
  scaleRef,
  dissolveRef,
  isSoftwareGl,
  reducedMotion,
}: GlassEnclosureCubeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const faceMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const outerEdgeMatRef = useRef<THREE.LineBasicMaterial>(null);

  const { boxGeo, edgeGeo, outerEdgeGeo, bracketGeo } = useMemo(() => {
    const box = new THREE.BoxGeometry(2.16, 2.16, 2.16);
    const edge = new THREE.EdgesGeometry(box);
    const outerBox = new THREE.BoxGeometry(2.34, 2.34, 2.34);
    const outerEdge = new THREE.EdgesGeometry(outerBox);
    const bracket = new THREE.BoxGeometry(0.095, 0.095, 0.095);
    outerBox.dispose();
    return {
      boxGeo: box,
      edgeGeo: edge,
      outerEdgeGeo: outerEdge,
      bracketGeo: bracket,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    if (!groupRef.current) return;

    const vis = opacityRef.current;
    const dissolve = dissolveRef.current;
    groupRef.current.visible = vis > 0.01;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      posRef.current[0],
      8,
      dt,
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      posRef.current[1],
      8,
      dt,
    );
    groupRef.current.position.z = THREE.MathUtils.damp(
      groupRef.current.position.z,
      posRef.current[2],
      8,
      dt,
    );

    const targetScale = scaleRef.current;
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, dt);
    groupRef.current.scale.setScalar(s);

    if (!reducedMotion && vis > 0.01) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = Math.sin(performance.now() * 0.0004) * 0.16 + 0.24;
    }

    if (faceMatRef.current) {
      const baseFaceOpacity = isSoftwareGl ? 0.13 : 0.88;
      faceMatRef.current.opacity = vis * (1 - dissolve * 0.6) * baseFaceOpacity;
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.opacity = vis * 0.85;
    }
    if (outerEdgeMatRef.current) {
      outerEdgeMatRef.current.opacity = vis * 0.24;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Frosted glass enclosure shell */}
      <mesh geometry={boxGeo} renderOrder={2}>
        <meshPhysicalMaterial
          ref={faceMatRef}
          color="#d4d8e0"
          roughness={0.14}
          metalness={0.04}
          transmission={isSoftwareGl ? 0 : 0.9}
          thickness={0.75}
          ior={1.48}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Crisp primary wireframe edge highlight */}
      <lineSegments geometry={edgeGeo} renderOrder={3}>
        <lineBasicMaterial ref={edgeMatRef} color="#ffffff" transparent opacity={0} />
      </lineSegments>

      {/* Secondary architectural containment lattice */}
      <lineSegments geometry={outerEdgeGeo} renderOrder={3}>
        <lineBasicMaterial ref={outerEdgeMatRef} color="#a1a1aa" transparent opacity={0} />
      </lineSegments>

      {/* 8 Corner Precision Node Brackets */}
      {CORNER_OFFSETS.map(([cx, cy, cz], i) => (
        <mesh
          key={i}
          geometry={bracketGeo}
          position={[cx * 1.08, cy * 1.08, cz * 1.08]}
        >
          <meshStandardMaterial color="#e4e4e7" roughness={0.22} metalness={0.92} />
        </mesh>
      ))}
    </group>
  );
}
