import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { LandingPage } from './landing-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([
      { path: '', component: LandingPage, pathMatch: 'full' },
      { path: 'projects', loadComponent: () => import('./projects-page').then((module) => module.ProjectsPage) },
      { path: '**', redirectTo: '' },
    ], withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    withRouterConfig({ onSameUrlNavigation: 'reload' })),
  ],
};
