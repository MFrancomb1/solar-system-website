import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PointOfInterest } from '../../../../models/planet';
import { PoiPanel } from './poi-panel';

const poi: PointOfInterest = {
  id: 'oceans', title: 'Oceans', description: 'Ocean content from the test backend.',
  position: { x: 25, y: 65 }, sourceUrl: 'https://example.org/oceans',
};
const media = {
  url: '/images/poi/ocean.jpg', alt: 'An ocean from above.',
  credit: 'Test media credit', sourceUrl: 'https://example.org/ocean-image',
};

describe('PoiPanel', () => {
  let fixture: ComponentFixture<PoiPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [PoiPanel] }).compileComponents();
    fixture = TestBed.createComponent(PoiPanel);
    fixture.componentRef.setInput('poi', poi);
    await fixture.whenStable();
  });

  it('shows named content and a source link and emits close from its native button', () => {
    const section = fixture.nativeElement.querySelector('section') as HTMLElement;
    const heading = fixture.nativeElement.querySelector('h3') as HTMLElement;
    expect(section.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(section.getAttribute('tabindex')).toBe('0');
    expect(heading.textContent).toBe(poi.title);
    expect(section.textContent).toContain(poi.description);
    expect(section.querySelector('a')?.getAttribute('href')).toBe(poi.sourceUrl);
    const button = section.querySelector('button') as HTMLButtonElement;
    expect(button.type).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Close point of interest panel');
    let closed = 0;
    fixture.componentInstance.closed.subscribe(() => closed++);
    button.click();
    expect(closed).toBe(1);
  });

  it('omits absent optional content without displaying an image failure', async () => {
    fixture.componentRef.setInput('poi', { ...poi, sourceUrl: undefined });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.querySelector('a')).toBeNull();
    expect(fixture.nativeElement.textContent).not.toContain('Image unavailable.');
    expect(fixture.nativeElement.textContent).toContain(poi.description);
  });

  it('renders optional media with alt text, attribution and a separate source', async () => {
    fixture.componentRef.setInput('poi', { ...poi, image: media });
    await fixture.whenStable();
    const img = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe(media.url);
    expect(img.alt).toBe(media.alt);
    const heading = fixture.nativeElement.querySelector('header') as HTMLElement;
    const description = fixture.nativeElement.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(heading.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(img.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(fixture.nativeElement.querySelector('figcaption')?.textContent).toContain(media.credit);
    expect(fixture.nativeElement.querySelector('figcaption a')?.getAttribute('href')).toBe(media.sourceUrl);
    expect(fixture.nativeElement.textContent).toContain(poi.description);
  });

  it('retains text after an image failure and handles a new topic or no image safely', async () => {
    fixture.componentRef.setInput('poi', { ...poi, image: media });
    await fixture.whenStable();
    fixture.nativeElement.querySelector('img').dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Image unavailable.');
    expect(fixture.nativeElement.textContent).toContain(poi.description);
    expect(fixture.nativeElement.querySelector('a')?.getAttribute('href')).toBe(poi.sourceUrl);
    expect(fixture.nativeElement.querySelector('button')).not.toBeNull();

    fixture.componentRef.setInput('poi', {
      ...poi, id: 'atmosphere', title: 'Atmosphere',
      image: { ...media, url: '/images/poi/clouds.jpg' },
    });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h3')?.textContent).toBe('Atmosphere');
    expect(fixture.nativeElement.querySelector('img')?.getAttribute('src')).toBe('/images/poi/clouds.jpg');
    expect(fixture.nativeElement.textContent).not.toContain('Image unavailable.');

    fixture.componentRef.setInput('poi', poi);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.textContent).not.toContain('Image unavailable.');
  });
});
