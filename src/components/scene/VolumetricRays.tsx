import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export interface VolumetricRaysProps {
  intensityRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const DUST_COUNT = 420;

export function VolumetricRays({ intensityRef, reducedMotion }: VolumetricRaysProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const rayMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;

        vec2 hash22(vec2 p) {
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453);
        }

        // Voronoi edge distance for underwater caustic cellular webs
        float voronoiEdge(vec2 x, float t) {
          vec2 n = floor(x);
          vec2 f = fract(x);

          float md = 8.0;
          vec2 mg = vec2(0.0);
          vec2 mr = vec2(0.0);

          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 o = hash22(n + g);
              o = 0.5 + 0.45 * sin(t + 6.2831 * o);
              vec2 r = g + o - f;
              float d = dot(r, r);
              if (d < md) {
                md = d;
                mr = r;
                mg = g;
              }
            }
          }

          float edgeDist = 8.0;
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = mg + vec2(float(i), float(j));
              vec2 o = hash22(n + g);
              o = 0.5 + 0.45 * sin(t + 6.2831 * o);
              vec2 r = g + o - f;
              if (dot(mr - r, mr - r) > 0.00001) {
                edgeDist = min(edgeDist, dot(0.5 * (mr + r), normalize(r - mr)));
              }
            }
          }
          return edgeDist;
        }

        void main() {
          // Polar projection radiating softly from top-center
          vec2 origin = vec2(0.5, 1.04);
          vec2 dir = vUv - origin;
          float angle = atan(dir.x, -dir.y);
          float dist = length(dir);

          // Organic cellular Voronoi caustic network (brightest in upper 60%)
          vec2 causticUv = vec2(vUv.x * 11.0, vUv.y * 7.6);
          float edge1 = voronoiEdge(causticUv, uTime * 0.45);
          float edge2 = voronoiEdge(causticUv * 1.45 + vec2(1.7, -0.9), -uTime * 0.35);

          float web1 = smoothstep(0.11, 0.0, edge1);
          float web2 = smoothstep(0.09, 0.0, edge2) * 0.6;
          float caustics = clamp(web1 + web2, 0.0, 1.0);

          // Soft downward volumetric rays
          float ray1 = pow(max(0.0, sin(angle * 10.0 + uTime * 0.22) * 0.5 + 0.5), 2.2);
          float ray2 = pow(max(0.0, sin(angle * 17.0 - uTime * 0.16) * 0.5 + 0.5), 2.6);
          float beam = (ray1 * 0.6 + ray2 * 0.45) * smoothstep(0.75, 0.0, abs(angle));

          float topMask = smoothstep(0.28, 0.96, vUv.y) * (1.0 - smoothstep(0.97, 1.0, vUv.y));
          float radialMask = smoothstep(0.95, 0.12, dist);

          float causticAlpha = caustics * topMask * radialMask * 0.52;
          float beamAlpha = beam * smoothstep(0.08, 0.92, vUv.y) * radialMask * 0.28;

          float alpha = (causticAlpha + beamAlpha) * uIntensity;
          vec3 col = mix(vec3(0.78, 0.81, 0.86), vec3(1.0, 1.0, 1.0), caustics);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

  const { dustGeo, dustMat } = useMemo(() => {
    const positions = new Float32Array(DUST_COUNT * 3);
    const seeds = new Float32Array(DUST_COUNT);
    let s = 4242;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < DUST_COUNT; i++) {
      positions[i * 3] = (rand() - 0.5) * 11.5;
      positions[i * 3 + 1] = (rand() - 0.5) * 7.2;
      positions[i * 3 + 2] = (rand() - 0.5) * 4.5 - 0.4;
      seeds[i] = rand();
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
        uIntensity: { value: 1.0 },
      },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.4 + aSeed * 12.0) * 0.14;
          pos.x += cos(uTime * 0.3 + aSeed * 9.0) * 0.1;

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp((16.0 / max(-mv.z, 1.0)) * (0.6 + 1.1 * aSeed), 1.5, 4.5);
          vAlpha = 0.25 + 0.65 * aSeed;
        }
      `,
      fragmentShader: `
        uniform float uIntensity;
        varying float vAlpha;

        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float falloff = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(vec3(0.92, 0.94, 0.98), falloff * vAlpha * (0.35 + 0.55 * uIntensity));
        }
      `,
    });

    return { dustGeo: geo, dustMat: mat };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    if (!reducedMotion) {
      rayMaterial.uniforms.uTime.value += dt;
      dustMat.uniforms.uTime.value += dt;
    }
    const targetIntensity = THREE.MathUtils.damp(
      rayMaterial.uniforms.uIntensity.value,
      intensityRef.current,
      5,
      dt,
    );
    rayMaterial.uniforms.uIntensity.value = targetIntensity;
    dustMat.uniforms.uIntensity.value = targetIntensity;
  });

  return (
    <group>
      <mesh ref={meshRef} position={[0, 1.15, -1.7]} material={rayMaterial}>
        <planeGeometry args={[11.5, 8.2]} />
      </mesh>
      <points ref={dustRef} geometry={dustGeo} material={dustMat} frustumCulled={false} />
    </group>
  );
}
