import assert from 'node:assert/strict';
import test from 'node:test';
import { rasterize } from './app.mjs';

test('one versus four boundary-inclusive samples on a one-pixel triangle', () => {
  const triangle = [[0, 0], [1, 0], [0, 1]];
  const center = rasterize(triangle, 1);
  assert.equal(center.area, .5);
  assert.equal(center.estimate, 1);
  const four = rasterize(triangle, 4);
  assert.equal(four.estimate, .75);
  assert.equal(four.cells[0].coverage, .75);
});

test('winding order does not change coverage and collinear points are empty', () => {
  const triangle = [[0, 0], [4, 1], [2, 5]];
  assert.deepEqual(rasterize(triangle, 4).cells, rasterize(triangle.toReversed(), 4).cells);
  assert.equal(rasterize([[0, 0], [2, 2], [4, 4]], 4).estimate, 0);
});

test('rejects an out-of-grid vertex or an unknown sampling rule', () => {
  assert.throws(() => rasterize([[0, 0], [1, 0], [0, 20]], 4), RangeError);
  assert.throws(() => rasterize([[0, 0], [1, 0], [0, 1]], 8), RangeError);
});

test('sixteen samples refine coverage and tiny edges exclude outside samples', () => {
  const diagonal = [[0, 0], [1, 0], [0, 1]];
  assert.equal(rasterize(diagonal, 16).estimate, .625);
  const tiny = [[.5 - 1e-6, .5 - 1e-12], [.5 + 1e-6, .5 - 1e-12], [.5, .5 - 2e-12]];
  assert.equal(rasterize(tiny, 1).estimate, 0);
});
