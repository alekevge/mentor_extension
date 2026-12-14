import './style.css';
import { bootstrapApplication } from '@angular/platform-browser';
import { inject, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { App } from './app';
import { provideRouter, withHashLocation } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { FullScreenService } from './services/fullScreen/fullscreen.provider';

bootstrapApplication(App, {
  providers: [provideZonelessChangeDetection(),
      provideAppInitializer(() => inject(FullScreenService).init()),
      provideRouter(routes, withHashLocation()),
      provideHttpClient()
  ],
}).catch((err: unknown) => console.error(err));
