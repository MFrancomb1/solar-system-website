import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HotspotPosition, ImageReference, PointOfInterest } from '../../../../models/planet';
import { PlanetViewer } from './planet-viewer';

const image: ImageReference = {
  url: '/images/planets/earth-test.jpg',
  alt: 'Earth image supplied by the test.',
  credit: 'Test image credit',
  sourceUrl: 'https://example.org/earth-image',
};
const pois: PointOfInterest[] = [
  { id: 'oceans', title: 'Oceans', description: 'Ocean content.', position: { x: 25, y: 50 } },
  { id: 'atmosphere', title: 'Atmosphere', description: 'Atmosphere content.', position: { x: 78, y: 26 } },
];

describe('PlanetViewer', () => {
  let fixture: ComponentFixture<PlanetViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [PlanetViewer] }).compileComponents();
    fixture = TestBed.createComponent(PlanetViewer);
    fixture.componentRef.setInput('image', image);
    fixture.componentRef.setInput('pointsOfInterest', pois);
    await fixture.whenStable();
  });

  function marker(id = 'oceans'): SVGGElement {
    const element = fixture.nativeElement.querySelector('[data-poi-id="' + id + '"]');
    expect(element).not.toBeNull();
    return element as SVGGElement;
  }

  it('renders image metadata and named markers in the image coordinate system', () => {
    const svg = fixture.nativeElement.querySelector('svg') as SVGSVGElement;
    expect(svg.getAttribute('viewBox')).toBe('0 0 1024 991');
    expect(svg.getAttribute('role')).toBe('group');
    expect(svg.getAttribute('aria-label')).toBe(image.alt);
    expect(svg.querySelector('image')?.getAttribute('href')).toBe(image.url);
    expect(svg.querySelector('image')?.getAttribute('preserveAspectRatio')).toBe('xMidYMid meet');
    expect(fixture.nativeElement.textContent).toContain(image.credit);
    expect(fixture.nativeElement.querySelector('figcaption a')?.getAttribute('href')).toBe(image.sourceUrl);
    expect(svg.querySelectorAll('[role="button"]')).toHaveLength(2);
    expect(marker().getAttribute('transform')).toBe('translate(256 495.5)');
    expect(marker().getAttribute('aria-label')).toBe('Explore Oceans');
    expect(marker().getAttribute('tabindex')).toBe('0');
  });

  it('omits malformed positions, accepts boundary coordinates and reacts to empty input', async () => {
    const invalidPositions = [
      null, { x: -1, y: 50 }, { x: 101, y: 50 }, { x: 50, y: -1 },
      { x: 50, y: 101 }, { x: NaN, y: 50 }, { x: 50, y: Infinity },
    ];
    fixture.componentRef.setInput('pointsOfInterest', [
      { ...pois[0], id: 'edge', position: { x: 0, y: 100 } },
      ...invalidPositions.map((position, index) => ({
        ...pois[0], id: 'invalid-' + index, position: position as unknown as HotspotPosition,
      })),
    ]);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('[role="button"]')).toHaveLength(1);
    expect(marker('edge').getAttribute('transform')).toBe('translate(0 991)');

    fixture.componentRef.setInput('pointsOfInterest', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('[role="button"]')).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('image')).not.toBeNull();
  });

  it('provides a safe fallback without controls when the image is absent', async () => {
    fixture.componentRef.setInput('image', null);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Planet image unavailable.');
    expect(fixture.nativeElement.querySelector('svg')).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="button"]')).toBeNull();
  });

  it('handles a failed image and recovers when a different image URL arrives', async () => {
    fixture.nativeElement.querySelector('image').dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Planet image unavailable.');
    expect(fixture.nativeElement.querySelector('svg')).toBeNull();

    fixture.componentRef.setInput('image', { url: '/images/recovered.jpg', alt: 'Recovered Earth' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('image')?.getAttribute('href')).toBe('/images/recovered.jpg');
    expect(fixture.nativeElement.querySelector('figcaption')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('[role="button"]')).toHaveLength(2);
  });

  it('renders parent-controlled selection without changing it when emitting an ID', async () => {
    fixture.componentRef.setInput('selectedPoiId', 'oceans');
    await fixture.whenStable();
    expect(marker().getAttribute('aria-pressed')).toBe('true');
    expect(marker().classList.contains('is-selected')).toBe(true);
    marker('atmosphere').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();
    expect(marker().getAttribute('aria-pressed')).toBe('true');
    expect(marker('atmosphere').getAttribute('aria-pressed')).toBe('false');

    fixture.componentRef.setInput('selectedPoiId', null);
    await fixture.whenStable();
    expect(marker().getAttribute('aria-pressed')).toBe('false');
    expect(marker().classList.contains('is-selected')).toBe(false);
  });

  it('can restore focus to a named marker and ignores a missing ID', () => {
    fixture.componentInstance.focusPoi('oceans');
    expect(document.activeElement).toBe(marker());
    fixture.componentInstance.focusPoi('missing');
    expect(document.activeElement).toBe(marker());
  });

  it.each([
    { label: 'click', type: 'click', key: undefined },
    { label: 'Enter', type: 'keydown', key: 'Enter' },
    { label: 'Space', type: 'keyup', key: ' ' },
  ])('emits the POI ID for $label activation', ({ type, key }) => {
    const ids: string[] = [];
    fixture.componentInstance.poiSelected.subscribe(id => ids.push(id));
    if (key === ' ') {
      const down = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      marker().dispatchEvent(down);
      expect(down.defaultPrevented).toBe(true);
      expect(ids).toEqual([]);
    }
    marker().dispatchEvent(key === undefined
      ? new MouseEvent(type, { bubbles: true })
      : new KeyboardEvent(type, { key, bubbles: true, cancelable: true }));
    expect(ids).toEqual(['oceans']);
  });
});
