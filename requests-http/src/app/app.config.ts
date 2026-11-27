import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // No curso original: HttpClientModule importado no AppModule.
    // Nota: provideHttpClient(withFetch()) troca o XMLHttpRequest pela Fetch API,
    // mas a Fetch API não emite eventos de progresso de UPLOAD — a aula
    // "Upload com progresso e download" depende deles, então ficamos com o
    // backend padrão (XHR).
    provideHttpClient(),
    provideRouter(routes),
  ]
};
