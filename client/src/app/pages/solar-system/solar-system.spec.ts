import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PlanetDetail, PlanetSummary } from '../../../models/planet';
import { routes } from '../../app.routes';
import { SolarSystem } from './solar-system';

const planets: PlanetSummary[] = [
  { id: 'earth', name: 'Earth', orbitalOrder: 3, description: 'Earth is the third planet from the Sun and the only astronomical object known to harbor life.' },
  { id: 'mars', name: 'Mars', orbitalOrder: 4, description: 'Mars is the fourth planet from the Sun. It is also known as the Red Planet for its orange-red appearance.'},
];

const allPlanets: PlanetSummary[] = [
  'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune',
].map((name, index) => ({
  id: name.toLowerCase(),
  name,
  orbitalOrder: index + 1,
  description: name + ' description from the test backend.',
}));

const allPlanetDetails: PlanetDetail[] = allPlanets.map((planet, index) => {
  const previous = allPlanets[index - 1];
  const next = allPlanets[index + 1];

  return {
    ...planet,
    image: null,
    pointsOfInterest: [],
    navigation: {
      previous: previous ? { id: previous.id, name: previous.name } : null,
      next: next ? { id: next.id, name: next.name } : null,
    },
  };
});

describe('SolarSystem', () => {
  let fixture: ComponentFixture<SolarSystem>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolarSystem],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SolarSystem);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('shows loading while the planet request is pending', () => {
    const request = http.expectOne({ method: 'GET', url: '/api/planets' });
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent)
      .toContain('Loading planets');

    request.flush(planets);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="status"]')).toBeNull();
  });

  it('renders backend-supplied planet names with profile links', () => {
    http.expectOne({ method: 'GET', url: '/api/planets' }).flush(planets);
    fixture.detectChanges();

    const links = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    expect(links.map(link => link.textContent?.trim())).toEqual(['Earth', 'Mars']);
    expect(links.map(link => link.getAttribute('href')))
      .toEqual(['/planet/earth', '/planet/mars']);
  });

  it('explains when no planets are available', () => {
    http.expectOne('/api/planets').flush([]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No planets available.');
    expect(fixture.nativeElement.querySelector('a')).toBeNull();
  });

  it('shows an error instead of loading when the server returns a failure', () => {
    http.expectOne('/api/planets').flush('Unavailable', {
      status: 503, statusText: 'Service Unavailable',
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent)
      .toContain('Unable to load planets.');
    expect(fixture.nativeElement.querySelector('[role="status"]')).toBeNull();
  });

  it('shows an error for a connection failure', () => {
    http.expectOne('/api/planets').error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent)
      .toContain('Unable to load planets.');
  });
});

describe('SolarSystem map navigation', () => {
  let harness: RouterTestingHarness;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });

    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create('/');
    http.expectOne({ method: 'GET', url: '/api/planets' }).flush(allPlanets);
    harness.detectChanges();
  });

  afterEach(() => http.verify());

  it.each(allPlanetDetails)('opens $name from its marker and returns to the overview', async planet => {
    const marker = harness.routeNativeElement?.querySelector(
      '[aria-label="View ' + planet.name + ' profile"]',
    ) as SVGCircleElement;
    expect(marker).not.toBeNull();

    marker.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/planet/' + planet.id);
    http.expectOne({ method: 'GET', url: '/api/planets/' + planet.id }).flush(planet);
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toBe(planet.name);
    expect(harness.routeNativeElement?.textContent).toContain(planet.description);

    const returnLink = harness.routeNativeElement?.querySelector('a') as HTMLAnchorElement;
    expect(returnLink.getAttribute('href')).toBe('/');
    returnLink.click();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/');
    http.expectOne({ method: 'GET', url: '/api/planets' }).flush(allPlanets);
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelectorAll('[role="button"]')).toHaveLength(8);
  });
});
