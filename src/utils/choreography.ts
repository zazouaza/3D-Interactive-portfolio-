export interface SceneChoreographyState {
  monolithPos: [number, number, number];
  monolithRotOffset: [number, number, number];
  monolithScale: number;
  cubePos: [number, number, number];
  particleRise: number;
  particleOpacity: number;
  particleWaveAmp: number;
  cubeOpacity: number;
  cubeScale: number;
  cubeDissolve: number;
  rayIntensity: number;
  cameraZ: number;
  activeSectionIndex: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function sampleSegment(p: number, values: [number, number, number, number, number, number]): number {
  const scaled = clamp01(p) * 5;
  const idx = Math.min(4, Math.floor(scaled));
  const localT = smoothstep(0, 1, scaled - idx);
  return lerp(values[idx], values[idx + 1], localT);
}

/**
 * Computes deterministic 3D choreography parameters across the 6 viewport sections:
 *   0.0 (S1 Hero): Center large monolith beneath Voronoi caustics
 *   0.2 (S2 Velocity): Monolith shifts cleanly LEFT; all copy & benchmarks on RIGHT
 *   0.4 (S3 Production Metrics): Monolith swings back CENTER and grows HUGE over particle wave; stats flank left & right
 *   0.6 (S4 Principles): Monolith shifts LEFT encased in translucent Glass Cube; headline & 5 principles on RIGHT
 *   0.8 (S5 Ecosystem): Monolith stays LEFT while cube dissolves & particle wave undulates; 2x4 logos on RIGHT
 *   1.0 (S6 Closing): Monolith dissolves into light rays on LEFT; closing CTA on RIGHT
 */
export function computeSceneChoreography(
  scrollProgress: number,
  isCompactViewport = false,
): SceneChoreographyState {
  const p = clamp01(scrollProgress);
  const spread = isCompactViewport ? 0.25 : 1.0;

  const activeSectionIndex = Math.min(5, Math.max(0, Math.round(p * 5)));

  const monolithX = sampleSegment(p, [
    0,
    -2.05 * spread,
    0,
    -1.95 * spread,
    -1.95 * spread,
    -1.85 * spread,
  ]);

  const monolithY = sampleSegment(p, [0.06, 0.0, 0.08, 0.02, 0.06, 0.1]);
  const monolithZ = sampleSegment(p, [0.35, -0.35, 0.65, -0.35, -0.65, -0.9]);

  const tiltX = sampleSegment(p, [0.06, 0.24, 0.04, 0.16, 0.1, -0.08]);
  const tiltZ = sampleSegment(p, [0.0, -0.18, 0.0, -0.14, -0.1, -0.05]);

  const monolithScale = sampleSegment(p, [1.24, 0.96, 1.44, 0.6, 0.78, 0.86]);

  // Particle terrain: rises in Section 3, stays visible across S4/S5, softens in S6
  const particleRise = sampleSegment(p, [-2.4, -2.0, -0.78, -0.92, -0.82, -1.15]);
  const particleOpacity = sampleSegment(p, [0.0, 0.15, 0.98, 0.85, 0.88, 0.35]);
  const particleWaveAmp = sampleSegment(p, [0.3, 0.35, 0.52, 0.42, 0.38, 0.28]);

  // Translucent Glass Cube: encases monolith on the LEFT in Section 4, dissolves into rays in S5/S6
  const cubeOpacity = sampleSegment(p, [0.0, 0.0, 0.0, 1.0, 0.25, 0.0]);
  const cubeScale = sampleSegment(p, [0.55, 0.55, 0.55, 0.96, 1.24, 1.4]);
  const cubeDissolve = sampleSegment(p, [0.0, 0.0, 0.0, 0.0, 0.65, 1.0]);

  // Volumetric Voronoi rays: bright in Hero (S1) and resurface in Closing (S6)
  const rayIntensity = sampleSegment(p, [1.0, 0.35, 0.48, 0.32, 0.38, 0.92]);

  const cameraZ = sampleSegment(p, [6.0, 6.2, 6.1, 6.5, 6.7, 6.8]);

  return {
    monolithPos: [monolithX, monolithY, monolithZ],
    monolithRotOffset: [tiltX, 0, tiltZ],
    monolithScale,
    cubePos: [monolithX, monolithY, monolithZ],
    particleRise,
    particleOpacity,
    particleWaveAmp,
    cubeOpacity,
    cubeScale,
    cubeDissolve,
    rayIntensity,
    cameraZ,
    activeSectionIndex,
  };
}

export function formatMetricValue(
  target: number,
  progress: number,
  decimals: number,
  prefix = '',
  suffix = '',
): string {
  const t = clamp01(progress);
  const eased = 1 - Math.pow(1 - t, 3);
  const current = target * eased;
  const formatted =
    decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
  return `${prefix}${formatted}${suffix}`;
}
