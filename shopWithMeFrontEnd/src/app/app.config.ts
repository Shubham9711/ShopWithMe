import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { provideAuth0 } from '@auth0/auth0-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideAuth0({
      domain: 'dev-shubagar.us.auth0.com',
      clientId: 'zDYHQR9e7gxMn7izj31NRneQ2Z3gO6uG',
      authorizationParams: {
        redirect_uri: 'http://localhost:4200',
      },
    }),
    CommonModule,
  ],
};
export default {
  auth: {
    domain: 'dev-shubagar.us.auth0.com',
    clientId: 'zDYHQR9e7gxMn7izj31NRneQ2Z3gO6uG',
    authorizationParams: {
      redirect_uri: 'http://localhost:4200',
      audience: 'http://localhost:8080',
    },
  },
  httpInterceptor: {
    allowedList: [
      'http://localhost:8080/api/orders/**',
      'http://localhost:8080/api/checkout/purchase',
    ],
  },
};
