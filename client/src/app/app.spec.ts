import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Solar System Explorer');
  });

  it.each(['loading', 'success', 'not-found'])(
    'returns to the map through the shared title from profile %s state', async state => {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      const http = TestBed.inject(HttpTestingController);
      await router.navigateByUrl('/planet/earth');
      fixture.detectChanges();
      const request = http.expectOne('/api/planets/earth');

      if (state === 'success') {
        request.flush({
          id: 'earth', name: 'Earth', orbitalOrder: 3, description: 'Test Earth.',
          image: null, pointsOfInterest: [], navigation: { previous: null, next: null },
        });
      } else if (state === 'not-found') {
        request.flush({ error: { code: 'PLANET_NOT_FOUND', message: 'Planet not found.' } },
          { status: 404, statusText: 'Not Found' });
      }
      fixture.detectChanges();
      const root = fixture.nativeElement as HTMLElement;
      const title = root.querySelector('header h1 a') as HTMLAnchorElement;
      expect(title.textContent).toBe('Solar System Explorer');
      expect(title.getAttribute('href')).toBe('/');
      expect(root.textContent).not.toContain('Back to the solar system');
      title.click();
      await fixture.whenStable();
      expect(router.url).toBe('/');
      if (state === 'loading') {
        expect(request.cancelled).toBe(true);
      }
      http.expectOne('/api/planets').flush([]);
      fixture.detectChanges();
      expect(root.querySelector('app-solar-system')).not.toBeNull();
    }
  );
});
