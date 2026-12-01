import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PlanetDetail } from '../../../models/planet';
import { routes } from '../../app.routes';
import { PlanetProfile } from './planet-profile';

const earth: PlanetDetail = {
  id: 'earth', name: 'Earth', orbitalOrder: 3,
  description: 'Earth detail supplied by the test backend.',
};
const mars: PlanetDetail = {
  id: 'mars', name: 'Mars', orbitalOrder: 4,
  description: 'Mars detail supplied by the test backend.',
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
});
