import { Component, inject, signal, viewChild } from '@angular/core';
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
import { PlanetDetail, PointOfInterest } from '../../../models/planet';
import { PlanetViewer } from './planet-viewer/planet-viewer';
import { PoiPanel } from './poi-panel/poi-panel';

type PlanetProfileState =
  | { status: 'loading' }
  | { status: 'success'; planet: PlanetDetail }
  | { status: 'error'; message: string };

@Component({
  selector: 'app-planet-profile',
  imports: [AsyncPipe, RouterLink, PlanetViewer, PoiPanel],
  templateUrl: './planet-profile.html',
  styleUrl: './planet-profile.css',
})
export class PlanetProfile {
  private planetService = inject(PlanetService);
  private activatedRoute = inject(ActivatedRoute);
  readonly selectedPoiId = signal<string | null>(null);
  private readonly viewer = viewChild(PlanetViewer);

  readonly state$: Observable<PlanetProfileState> =
    this.activatedRoute.paramMap.pipe(
      switchMap(params => {
        this.selectedPoiId.set(null);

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

  onPoiSelected(id: string, planet: PlanetDetail): void {
    if (planet.pointsOfInterest.some(poi => poi.id === id)) {
        this.selectedPoiId.set(id);
    }
  }

  getSelectedPoi(planet: PlanetDetail): PointOfInterest | null {
      const id = this.selectedPoiId();

      return planet.pointsOfInterest.find(poi => poi.id === id) ?? null;
  }

  closePoi(): void {
      const id = this.selectedPoiId();

      this.selectedPoiId.set(null);

      if (id !== null) {
          this.viewer()?.focusPoi(id);
      }
  }
}