// Archivo: src/app/app.config.ts (VERSIÓN FINAL LIMPIA)

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
// ❌ ¡ELIMINAR ESTA LÍNEA DE IMPORTACIÓN!
// ❌ import { provideForms } from '@angular/forms'; 

import { routes } from './app.routes'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // ❌ ¡ELIMINAR ESTA LÍNEA DE USO!
    // ❌ provideForms(), 
    provideHttpClient() // Mantener esta línea para la conexión REST
  ]
};