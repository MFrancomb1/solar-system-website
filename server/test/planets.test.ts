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
    // Sprint 4.4 inventory: these assertions expect the complete student-applied batch.
    assert.ok(detail.image);
    assert.ok(detail.image.alt.trim() && detail.image.credit?.trim());
    assert.ok(detail.image.sourceUrl?.startsWith('https://'));
    assert.ok(detail.image.url.startsWith('/images/planets/'));
    assert.ok(Number.isFinite(detail.image.width) && detail.image.width > 0);
    assert.ok(Number.isFinite(detail.image.height) && detail.image.height > 0);
    assert.equal(detail.pointsOfInterest.length, 3);
    assert.equal(new Set(detail.pointsOfInterest.map(poi => poi.id)).size, 3);
    for (const poi of detail.pointsOfInterest) {
      assert.ok(poi.title.trim() && poi.description.trim());
      assert.ok(poi.sourceUrl?.startsWith('https://'));
      for (const coordinate of [poi.position.x, poi.position.y]) {
        assert.ok(Number.isFinite(coordinate) && coordinate >= 0 && coordinate <= 100);
      }
    }
    if (id === 'mars') {
      assert.ok(detail.image);
      assert.equal(detail.image.url, '/images/planets/mars-globe.jpg');
      assert.equal(detail.image.width, 1280);
      assert.equal(detail.image.height, 1280);
      assert.equal(detail.image.credit, 'NASA/JPL-Caltech');
      assert.equal(detail.image.sourceUrl, 'https://science.nasa.gov/resource/mars-planet-globe/');
      assert.ok(detail.image.alt.trim());
    }
  });
});

test('Earth supplies attributed image metadata and three unique finite in-range POIs', () => {
  const earth = getPlanetDetail('earth');
  assert.ok(earth?.image);
  assert.equal(earth.image.url, '/images/planets/npp-cropped_print.jpg');
  assert.equal(earth.image.width, 1024);
  assert.equal(earth.image.height, 991);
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

test('Mars supplies three distinct sourced topics with usable positions', () => {
  const mars = getPlanetDetail('mars');
  assert.ok(mars);
  assert.deepEqual(mars.pointsOfInterest.map(poi => poi.id), [
    'olympus-mons', 'polar-ice-caps', 'rover-exploration',
  ]);
  for (const poi of mars.pointsOfInterest) {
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
