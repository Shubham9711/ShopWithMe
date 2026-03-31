import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Shoproutes } from '../shop/shop.routes';
import { Authroutes } from './auth.routes';
import { FormsModule } from '@angular/forms';

export const AuthConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(Authroutes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    CommonModule,
    FormsModule,
  ],
};
