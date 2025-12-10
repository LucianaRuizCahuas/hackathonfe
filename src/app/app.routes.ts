// Archivo: src/app/app.routes.ts

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
// ⚠️ Importa el CorresponsalComponent que creaste en la carpeta 'pages/corresponsal'
import { CorresponsalComponent } from './pages/corresponsal/corresponsal.component'; 

export const routes: Routes = [
    // 1. Ruta principal (/)
    { path: '', component: HomeComponent },
    
    // 2. Ruta para el CRUD de Corresponsales
    // Esta será la ruta para acceder a la tabla, formularios y acciones CRUD/Reportes.
    { path: 'corresponsales', component: CorresponsalComponent },
    
    // 3. (Opcional) Ruta comodín para manejar URL no encontradas (404)
    { path: '**', redirectTo: '' }
];