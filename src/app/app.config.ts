import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

/**
 * CONFIGURACIÓN DE RUTAS CON ROUTERMODULE
 * 
 * Este archivo configura el sistema de rutas de Angular.
 * 
 * provideRouter(routes):
 *   - Configura RouterModule con nuestras rutas definidas en app.routes.ts
 *   - Es el punto de entrada donde Angular sabe qué rutas existen
 * 
 * withComponentInputBinding():
 *   - Permite recibir parámetros de ruta como @Input() en componentes
 *   - Ejemplo: Si la ruta es /curso/:id, el componente puede recibir id como input
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding())
  ]
};
