import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { PlanetSummary, PlanetDetail } from '../../models/planet';

@Injectable({ providedIn: 'root'})
export class PlanetService {
    private readonly http = inject(HttpClient);

    getPlanets(): Observable<PlanetSummary[]> {
        const url: string = "/api/planets";
        return this.http.get<PlanetSummary[]>(url);
    }

    getPlanet(id: string): Observable<PlanetDetail> {
        const url: string = `/api/planets/${encodeURIComponent(id)}`;
        return this.http.get<PlanetDetail>(url);
    }
}