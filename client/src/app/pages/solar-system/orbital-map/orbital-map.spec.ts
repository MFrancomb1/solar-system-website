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
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
