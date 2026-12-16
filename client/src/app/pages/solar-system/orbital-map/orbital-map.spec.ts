import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { PlanetSummary } from '../../../../models/planet';
import { OrbitalMap } from './orbital-map';

const earth: PlanetSummary = {
  id: 'earth',
  name: 'Earth',
  orbitalOrder: 3,
  description: 'Earth supplied through the input.',
};

describe('OrbitalMap', () => {
  let component: OrbitalMap;
  let fixture: ComponentFixture<OrbitalMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrbitalMap],
    }).compileComponents();

    fixture = TestBed.createComponent(OrbitalMap);
    fixture.componentRef.setInput('planets', []);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
  });

  async function renderEarth(): Promise<SVGCircleElement> {
    fixture.componentRef.setInput('planets', [earth]);
    await fixture.whenStable();

    const marker = fixture.nativeElement.querySelector('[role="button"]') as SVGCircleElement;
    expect(marker).not.toBeNull();
    return marker;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders supplied planets and updates when the input changes', async () => {
    fixture.componentRef.setInput('planets', [earth]);
    await fixture.whenStable();

    expect(component.renderedPlanets()).toHaveLength(1);
    expect(component.renderedPlanets()[0]).toMatchObject(earth);

    // One orbital path, one planet marker, and the Sun.
    expect(fixture.nativeElement.querySelectorAll('circle'))
      .toHaveLength(3);

    fixture.componentRef.setInput('planets', []);
    await fixture.whenStable();

    expect(component.renderedPlanets()).toEqual([]);

    // The isolated child still draws its Sun.
    expect(fixture.nativeElement.querySelectorAll('circle'))
      .toHaveLength(1);
  });

  it('shows API content on pointer entry and dismisses it with Escape', async () => {
    const marker = await renderEarth();
    expect(marker.getAttribute('aria-label')).toBe('View Earth profile');
    expect(marker.getAttribute('tabindex')).toBe('0');

    marker.dispatchEvent(new Event('pointerenter'));
    await fixture.whenStable();

    const tooltip = fixture.nativeElement.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip).not.toBeNull();
    expect(tooltip.textContent).toContain(earth.name);
    expect(tooltip.textContent).toContain(earth.description);
    expect(marker.getAttribute('aria-describedby')).toBe(tooltip.id);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).toBeNull();
    expect(marker.getAttribute('aria-describedby')).toBeNull();
  });

  it('opens on focus and keeps focus on the marker when Escape dismisses the tooltip', async () => {
    const marker = await renderEarth();
    marker.focus();
    await fixture.whenStable();

    expect(document.activeElement).toBe(marker);
    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).not.toBeNull();

    marker.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(document.activeElement).toBe(marker);
    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).toBeNull();

    marker.blur();
    marker.focus();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).not.toBeNull();
  });

  it('keeps the tooltip open during pointer travel and closes after leaving the box', async () => {
    const marker = await renderEarth();
    marker.dispatchEvent(new Event('pointerenter'));
    await fixture.whenStable();

    const tooltip = fixture.nativeElement.querySelector('[role="tooltip"]') as HTMLElement;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });

    marker.dispatchEvent(new Event('pointerleave'));
    vi.advanceTimersByTime(100);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).toBe(tooltip);

    tooltip.dispatchEvent(new Event('pointerenter'));
    vi.advanceTimersByTime(500);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).toBe(tooltip);

    tooltip.dispatchEvent(new Event('pointerleave'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="tooltip"]')).toBeNull();
  });

  it.each([
    { label: 'click', eventType: 'click', key: undefined },
    { label: 'Enter', eventType: 'keydown', key: 'Enter' },
    { label: 'Space', eventType: 'keyup', key: ' ' },
  ])('emits the selected ID for $label activation', async ({ eventType, key }) => {
    const marker = await renderEarth();
    const selectedIds: string[] = [];
    component.planetSelected.subscribe(id => selectedIds.push(id));

    if (key === ' ') {
      const keyDown = new KeyboardEvent('keydown', {
        key: ' ', bubbles: true, cancelable: true,
      });
      marker.dispatchEvent(keyDown);
      expect(keyDown.defaultPrevented).toBe(true);
      expect(selectedIds).toEqual([]);
    }

    const event = key === undefined
      ? new MouseEvent(eventType, { bubbles: true })
      : new KeyboardEvent(eventType, { key, bubbles: true, cancelable: true });
    marker.dispatchEvent(event);

    expect(selectedIds).toEqual([earth.id]);
  });

});
