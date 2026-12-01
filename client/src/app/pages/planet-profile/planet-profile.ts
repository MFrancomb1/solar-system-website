import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  Observable,
  catchError,
  map,
  of,
  startWith,
  switchMap
} from 'rxjs';

import { PlanetService } from '../../services/planet-service';
import { PlanetDetail } from '../../../models/planet';

type PlanetProfileState =
  | { status: 'loading' }
  | { status: 'success'; planet: PlanetDetail }
  | { status: 'error'; message: string };

@Component({
  selector: 'app-planet-profile',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './planet-profile.html',
  styleUrl: './planet-profile.css',
})
export class PlanetProfile {
  private planetService = inject(PlanetService);
  private activatedRoute = inject(ActivatedRoute);

  readonly state$: Observable<PlanetProfileState> =
    this.activatedRoute.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');

        if (id === null) {
          return of<PlanetProfileState>({
            status: 'error',
            message: 'Missing planet ID.'
          });
        }

        return this.planetService.getPlanet(id).pipe(
          map((planet): PlanetProfileState => ({
            status: 'success',
            planet
          })),

          catchError((error: HttpErrorResponse) =>
            of<PlanetProfileState>({
              status: 'error',
              message: error.status === 404
                ? 'Planet not found.'
                : 'Unable to load planet. Please try again later.'
            })
          ),

          startWith<PlanetProfileState>({ status: 'loading' })
        );
      })
    );
}