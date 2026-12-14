import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeSceneChoreography,
  formatMetricValue,
} from './choreography';

test('clamp01 clamps out-of-range and non-finite inputs safely', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.4), 1);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(Number.NaN), 0);
});

test('Hero section keeps monolith centered with strong volumetric rays and hidden cube', () => {
  const state = computeSceneChoreography(0);
  assert.equal(state.activeSectionIndex, 0);
  assert.equal(state.monolithPos[0], 0);
  assert.equal(state.cubeOpacity, 0);
  assert.equal(state.particleOpacity, 0);
  assert.ok(state.rayIntensity > 0.9);
  assert.ok(state.monolithScale >= 1.2);
});

test('Section 2 shifts monolith cleanly to the left for right-aligned Velocity & Stack', () => {
  const state = computeSceneChoreography(0.2);
  assert.equal(state.activeSectionIndex, 1);
  assert.ok(state.monolithPos[0] < -1.8);
  assert.ok(state.monolithRotOffset[0] > 0.2);
  assert.ok(state.monolithRotOffset[2] < -0.1);
});

test('Section 3 swings monolith back to center, grows large, and raises particle wave', () => {
  const state = computeSceneChoreography(0.4);
  assert.equal(state.activeSectionIndex, 2);
  assert.equal(state.monolithPos[0], 0);
  assert.ok(state.monolithScale >= 1.4);
  assert.ok(state.particleOpacity > 0.9);
  assert.ok(state.particleRise > -0.9);
});

test('Section 4 shifts monolith left and materializes translucent glass cube around it', () => {
  const state = computeSceneChoreography(0.6);
  assert.equal(state.activeSectionIndex, 3);
  assert.ok(state.monolithPos[0] < -1.8);
  assert.equal(state.cubePos[0], state.monolithPos[0]);
  assert.ok(state.cubeOpacity > 0.95);
  assert.ok(state.cubeScale >= 0.9);
});

test('Section 5 keeps monolith left for right-aligned ecosystem logos', () => {
  const state = computeSceneChoreography(0.8);
  assert.equal(state.activeSectionIndex, 4);
  assert.ok(state.monolithPos[0] < -1.8);
  assert.ok(state.particleOpacity > 0.8);
});

test('Section 6 keeps monolith left and dissolves glass cube back into light rays', () => {
  const state = computeSceneChoreography(1.0);
  assert.equal(state.activeSectionIndex, 5);
  assert.ok(state.monolithPos[0] < -1.6);
  assert.equal(state.cubeOpacity, 0);
  assert.equal(state.cubeDissolve, 1);
  assert.ok(state.rayIntensity > 0.85);
});

test('formatMetricValue formats integers, decimals, prefixes, and suffixes accurately', () => {
  assert.equal(formatMetricValue(99.99, 1, 2, '', '%'), '99.99%');
  assert.equal(formatMetricValue(1.4, 1, 1, '', 'M+'), '1.4M+');
  assert.equal(formatMetricValue(42, 1, 0, '', ''), '42');
  assert.equal(formatMetricValue(65, 1, 0, '-', '%'), '-65%');
  assert.equal(formatMetricValue(42, 0, 0, '', ''), '0');
});
