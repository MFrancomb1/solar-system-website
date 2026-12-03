import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrbitalMap } from './orbital-map';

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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders supplied planets and updates when the input changes', async () => {
    const earth = {
      id: 'earth',
      name: 'Earth',
      orbitalOrder: 3,
      description: 'Earth supplied through the input.',
    };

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

});
