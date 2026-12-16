import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPlanetDetail, planets } from '../src/planets.js';

const ids = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

test('all eight details preserve identity and return lightweight nonwrapping neighbors', () => {
  assert.deepEqual(planets.map(planet => planet.id), ids);
  ids.forEach((id, index) => {
    const detail = getPlanetDetail(id);
    assert.ok(detail);
    assert.equal(detail.id, id);
    assert.equal(detail.orbitalOrder, index + 1);
    const reference = (neighbor: string | undefined) => neighbor
      ? { id: neighbor, name: neighbor[0].toUpperCase() + neighbor.slice(1) }
      : null;
    assert.deepEqual(detail.navigation, {
      previous: reference(ids[index - 1]), next: reference(ids[index + 1]),
    });
    if (id !== 'earth') {
      assert.equal(detail.image, null);
      assert.deepEqual(detail.pointsOfInterest, []);
    }
  });
});

test('Earth supplies attributed image metadata and three unique finite in-range POIs', () => {
  const earth = getPlanetDetail('earth');
  assert.ok(earth?.image);
  assert.equal(earth.image.url, '/images/planets/npp-cropped_print.jpg');
  assert.ok(earth.image.alt.trim());
  assert.ok(earth.image.credit?.includes('Norman Kuring'));
  assert.ok(earth.image.sourceUrl?.startsWith('https://'));
  assert.equal(earth.pointsOfInterest.length, 3);
  assert.equal(new Set(earth.pointsOfInterest.map(poi => poi.id)).size, 3);
  for (const poi of earth.pointsOfInterest) {
    assert.ok(poi.title.trim() && poi.description.trim());
    assert.ok(poi.sourceUrl?.startsWith('https://'));
    for (const coordinate of [poi.position.x, poi.position.y]) {
      assert.ok(Number.isFinite(coordinate) && coordinate >= 0 && coordinate <= 100);
    }
  }
});

test('unknown and case-mismatched IDs return no detail', () => {
  for (const id of ['Earth', 'pluto', 'does-not-exist', '']) {
    assert.equal(getPlanetDetail(id), undefined);
  }
});

test('navigation follows orbitalOrder without sorting the stored array in place', () => {
  // This mutation is confined to this test process; it never changes the running API.
  const original = [...planets];
  planets.reverse();
  try {
    const before = planets.map(planet => planet.id);
    assert.deepEqual(getPlanetDetail('earth')?.navigation, {
      previous: { id: 'venus', name: 'Venus' }, next: { id: 'mars', name: 'Mars' },
    });
    assert.deepEqual(planets.map(planet => planet.id), before);
  } finally {
    planets.splice(0, planets.length, ...original);
  }
});
