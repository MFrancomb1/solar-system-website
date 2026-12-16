import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PlanetDetail } from '../../../models/planet';
import { routes } from '../../app.routes';
import { PlanetProfile } from './planet-profile';

const earth: PlanetDetail = {
  id: 'earth', name: 'Earth', orbitalOrder: 3,
  description: 'Earth detail supplied by the test backend.',
  image: null,
  pointsOfInterest: [],
  navigation: {
    previous: { id: 'venus', name: 'Venus' },
    next: { id: 'mars', name: 'Mars' },
  },
};
const mars: PlanetDetail = {
  id: 'mars', name: 'Mars', orbitalOrder: 4,
  description: 'Mars detail supplied by the test backend.',
  image: null,
  pointsOfInterest: [],
  navigation: {
    previous: { id: 'earth', name: 'Earth' },
    next: { id: 'jupiter', name: 'Jupiter' },
  },
};

const interactiveEarth: PlanetDetail = {
  ...earth,
  image: { url: '/images/planets/earth-test.jpg', alt: 'Test Earth' },
  pointsOfInterest: [
    { id: 'atmosphere', title: 'Atmosphere', description: 'Test atmosphere content.', position: { x: 78, y: 26 } },
    { id: 'oceans', title: 'Oceans', description: 'Test oceans content.', position: { x: 25, y: 65 } },
    { id: 'exploration', title: 'Exploration', description: 'Test exploration content.', position: { x: 48, y: 40 } },
  ],
};

describe('PlanetProfile', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  async function openEarth(): Promise<PlanetProfile> {
    const component = await harness.navigateByUrl('/planet/earth', PlanetProfile);
    http.expectOne('/api/planets/earth').flush(interactiveEarth);
    harness.detectChanges();
    return component;
  }

  function marker(id: string): SVGGElement {
    const element = harness.routeNativeElement?.querySelector('[data-poi-id="' + id + '"]');
    expect(element).not.toBeNull();
    return element as SVGGElement;
  }

  it('loads a directly entered profile URL and displays its description and return link', async () => {
    await harness.navigateByUrl('/planet/earth', PlanetProfile);
    const request = http.expectOne({ method: 'GET', url: '/api/planets/earth' });
    expect(harness.routeNativeElement?.textContent).toContain('Loading planet');

    request.flush(earth);
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe('Earth');
    expect(harness.routeNativeElement?.textContent).toContain(earth.description);
    expect(harness.routeNativeElement?.textContent).not.toContain('Loading planet');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href')).toBe('/');
  });

  it('loads a new planet when the route ID changes on the same component', async () => {
    const component = await harness.navigateByUrl('/planet/earth', PlanetProfile);
    http.expectOne('/api/planets/earth').flush(earth);
    harness.detectChanges();

    const nextComponent = await harness.navigateByUrl('/planet/mars', PlanetProfile);
    expect(nextComponent).toBe(component);
    expect(harness.routeNativeElement?.textContent).toContain('Loading planet');
    expect(harness.routeNativeElement?.querySelector('h2')).toBeNull();

    http.expectOne({ method: 'GET', url: '/api/planets/mars' }).flush(mars);
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe('Mars');
    expect(harness.routeNativeElement?.textContent).toContain(mars.description);
  });

  it('shows a missing-planet message and can recover on a later valid route', async () => {
    const component = await harness.navigateByUrl('/planet/pluto', PlanetProfile);
    http.expectOne('/api/planets/pluto').flush({
      error: { code: 'PLANET_NOT_FOUND', message: 'Planet not found.' },
    }, { status: 404, statusText: 'Not Found' });
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent)
      .toBe('Planet not found.');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href')).toBe('/');

    expect(await harness.navigateByUrl('/planet/mars', PlanetProfile)).toBe(component);
    http.expectOne('/api/planets/mars').flush(mars);
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe('Mars');
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows a generic error for server failures and keeps the return link', async () => {
    await harness.navigateByUrl('/planet/earth', PlanetProfile);
    http.expectOne('/api/planets/earth').flush('Unavailable', {
      status: 503, statusText: 'Service Unavailable',
    });
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent)
      .toContain('Unable to load planet.');
    expect(harness.routeNativeElement?.textContent).not.toContain('Loading planet');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href')).toBe('/');
  });

  it('shows a generic error for connection failures', async () => {
    await harness.navigateByUrl('/planet/earth', PlanetProfile);
    http.expectOne('/api/planets/earth').error(new ProgressEvent('error'));
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent)
      .toContain('Unable to load planet.');
  });

  it('cancels an obsolete request when navigating to another planet', async () => {
    await harness.navigateByUrl('/planet/earth', PlanetProfile);
    const obsoleteRequest = http.expectOne('/api/planets/earth');

    await harness.navigateByUrl('/planet/mars', PlanetProfile);
    expect(obsoleteRequest.cancelled).toBe(true);
    http.expectOne('/api/planets/mars').flush(mars);
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe('Mars');
  });

  it('selects, switches, repeats and closes topics without requests or recreating the viewer', async () => {
    const component = await openEarth();
    const root = harness.routeNativeElement as HTMLElement;
    const viewer = root.querySelector('app-planet-viewer');
    const image = root.querySelector('svg image');
    expect(root.querySelector('app-poi-panel')).toBeNull();

    marker('atmosphere').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    harness.detectChanges();
    const panel = root.querySelector('app-poi-panel');
    expect(panel?.querySelector('h3')?.textContent).toBe('Atmosphere');
    expect(marker('atmosphere').getAttribute('aria-pressed')).toBe('true');

    marker('oceans').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    harness.detectChanges();
    expect(root.querySelector('app-poi-panel')).toBe(panel);
    expect(panel?.textContent).toContain('Test oceans content.');
    expect(marker('atmosphere').getAttribute('aria-pressed')).toBe('false');
    expect(marker('oceans').classList.contains('is-selected')).toBe(true);

    marker('oceans').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    harness.detectChanges();
    expect(root.querySelector('app-poi-panel')).toBe(panel);
    expect(panel?.querySelector('h3')?.textContent).toBe('Oceans');
    expect(root.querySelector('app-planet-viewer')).toBe(viewer);
    expect(root.querySelector('svg image')).toBe(image);
    expect(TestBed.inject(Router).url).toBe('/planet/earth');
    http.expectNone(request => request.url.startsWith('/api/'));

    const close = panel?.querySelector('button') as HTMLButtonElement;
    close.focus();
    close.click();
    harness.detectChanges();
    expect(root.querySelector('app-poi-panel')).toBeNull();
    expect(component.selectedPoiId()).toBeNull();
    expect(marker('oceans').getAttribute('aria-pressed')).toBe('false');
    expect(document.activeElement).toBe(marker('oceans'));
    expect(root.querySelector('app-planet-viewer')).toBe(viewer);

    component.onPoiSelected('unknown-topic', interactiveEarth);
    harness.detectChanges();
    expect(root.querySelector('app-poi-panel')).toBeNull();
  });

  it('uses the next link and clears selection when the same component changes planet and returns', async () => {
    const component = await openEarth();
    const previous = harness.routeNativeElement?.querySelector('a[rel="prev"]');
    const next = harness.routeNativeElement?.querySelector('a[rel="next"]') as HTMLAnchorElement;
    expect(previous?.getAttribute('href')).toBe('/planet/venus');
    expect(next.getAttribute('href')).toBe('/planet/mars');
    marker('atmosphere').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    harness.detectChanges();

    next.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/planet/mars');
    expect(harness.routeDebugElement?.componentInstance).toBe(component);
    expect(component.selectedPoiId()).toBeNull();
    http.expectOne('/api/planets/mars').flush(mars);
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('app-poi-panel')).toBeNull();
    expect(harness.routeNativeElement?.textContent).toContain('Planet image unavailable.');

    expect(await harness.navigateByUrl('/planet/earth', PlanetProfile)).toBe(component);
    http.expectOne('/api/planets/earth').flush(interactiveEarth);
    harness.detectChanges();
    expect(component.selectedPoiId()).toBeNull();
    expect(harness.routeNativeElement?.querySelector('app-poi-panel')).toBeNull();
    expect(marker('atmosphere').getAttribute('aria-pressed')).toBe('false');
  });

  it('clears a selected topic through a missing-planet error and later recovery', async () => {
    const component = await openEarth();
    marker('oceans').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    harness.detectChanges();
    expect(component.selectedPoiId()).toBe('oceans');

    await harness.navigateByUrl('/planet/pluto', PlanetProfile);
    http.expectOne('/api/planets/pluto').flush({}, { status: 404, statusText: 'Not Found' });
    harness.detectChanges();
    expect(component.selectedPoiId()).toBeNull();
    expect(harness.routeNativeElement?.querySelector('app-poi-panel')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent).toBe('Planet not found.');

    await harness.navigateByUrl('/planet/earth', PlanetProfile);
    http.expectOne('/api/planets/earth').flush(interactiveEarth);
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('app-poi-panel')).toBeNull();
    expect(marker('oceans').getAttribute('aria-pressed')).toBe('false');
  });

  it.each([
    { id: 'mercury', name: 'Mercury', order: 1, previous: null, next: { id: 'venus', name: 'Venus' } },
    { id: 'neptune', name: 'Neptune', order: 8, previous: { id: 'uranus', name: 'Uranus' }, next: null },
  ])('omits the unavailable boundary link on $name without wrapping', async boundary => {
    await harness.navigateByUrl('/planet/' + boundary.id, PlanetProfile);
    http.expectOne('/api/planets/' + boundary.id).flush({
      ...mars, id: boundary.id, name: boundary.name, orbitalOrder: boundary.order,
      navigation: { previous: boundary.previous, next: boundary.next },
    } satisfies PlanetDetail);
    harness.detectChanges();
    const root = harness.routeNativeElement as HTMLElement;
    expect(root.querySelectorAll('.planet-navigation a')).toHaveLength(1);
    expect(root.querySelector('a[rel="prev"]')?.getAttribute('href') ?? null)
      .toBe(boundary.previous ? '/planet/' + boundary.previous.id : null);
    expect(root.querySelector('a[rel="next"]')?.getAttribute('href') ?? null)
      .toBe(boundary.next ? '/planet/' + boundary.next.id : null);
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/');
    expect(root.textContent).toContain('Planet image unavailable.');
  });
});
