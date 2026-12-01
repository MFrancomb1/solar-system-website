import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanetProfile } from './planet-profile';

describe('PlanetProfile', () => {
  let component: PlanetProfile;
  let fixture: ComponentFixture<PlanetProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanetProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanetProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
