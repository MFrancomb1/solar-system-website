import { Routes } from '@angular/router';
import { SolarSystem } from './pages/solar-system/solar-system';
import { PlanetProfile } from './pages/planet-profile/planet-profile';

export const routes: Routes = [
    {path: '', component: SolarSystem},
    {path: 'planet/:id', component: PlanetProfile}
];
