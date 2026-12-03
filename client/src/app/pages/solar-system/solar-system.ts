import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  Observable,
  catchError,
  map,
  of,
  startWith
} from 'rxjs';
import { OrbitalMap } from './orbital-map/orbital-map';

import { PlanetService } from '../../services/planet-service';
import { PlanetSummary } from '../../../models/planet';

type SolarSystemState =
  | { status: 'loading' }
  | { status: 'success'; planets: PlanetSummary[] }
  | { status: 'error'; message: string };

@Component({
  selector: 'app-solar-system',
  imports: [AsyncPipe, RouterLink, OrbitalMap],
  templateUrl: './solar-system.html',
  styleUrl: './solar-system.css',
})
export class SolarSystem {
  private planetService = inject(PlanetService);

  readonly state$: Observable<SolarSystemState> =
    this.planetService.getPlanets().pipe(
      map((planets): SolarSystemState => ({
        status: 'success',
        planets
      })),

      catchError(() =>
        of<SolarSystemState>({
          status: 'error',
          message: 'Unable to load planets. Please try again later.'
        })
      ),

      startWith<SolarSystemState>({ status: 'loading' })
    );
}