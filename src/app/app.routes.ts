import { provideRouter, Routes, withHashLocation } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard'
import { Details } from './pages/details/details'
import { Edit } from './pages/edit/edit'
import { TradeLogs } from './pages/trade-logs/trade-logs'
import { ApplicationConfig } from '@angular/core';


export const routes: Routes = [
  { path: "", redirectTo: 'dashboard', pathMatch: 'full' },
  { path: "dashboard", component: Dashboard },
  { path: "details", component: Details },
  { path: "edit", component: Edit },
  { path: "tradelogs", component: TradeLogs },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation())
  ]
}
