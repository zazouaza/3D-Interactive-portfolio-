import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjectsByCategory, validateContactForm } from './validation';
import type { ProjectCaseStudy } from '../types/portfolio';

test('validateContactForm rejects empty or invalid fields with specific errors', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: 'Architecture Advisory',
    message: 'Too short',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input', () => {
  const result = validateContactForm({
    name: 'Elena Rostova',
    email: 'elena@systems.io',
    topic: 'Senior Engineering Role',
    message: 'Interested in discussing distributed storage systems.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('filterProjectsByCategory returns matching projects or all when All is selected', () => {
  const sample: ProjectCaseStudy[] = [
    {
      id: 'p1',
      title: 'Aegis Mesh',
      category: 'Distributed Systems',
      year: '2026',
      summary: 'Summary',
      architectureNotes: [],
      impactMetrics: [],
      stack: [],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/aegis',
    },
    {
      id: 'p2',
      title: 'Chronos DB',
      category: 'Cloud Infrastructure',
      year: '2025',
      summary: 'Summary',
      architectureNotes: [],
      impactMetrics: [],
      stack: [],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/chronos',
    },
  ];

  assert.equal(filterProjectsByCategory(sample, 'All').length, 2);
  assert.equal(filterProjectsByCategory(sample, 'Distributed Systems').length, 1);
  assert.equal(filterProjectsByCategory(sample, 'Distributed Systems')[0].id, 'p1');
});
