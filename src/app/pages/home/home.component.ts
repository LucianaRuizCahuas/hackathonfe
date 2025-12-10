// Archivo: src/app/pages/home/home.component.ts (CORRECCIÓN FINAL DE PROPIEDADES)

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router'; // Necesario para [routerLink] (Error anterior)

@Component({
  selector: 'app-home',
  standalone: true, 
  // CRÍTICO: Añadir RouterLink para que el HTML funcione.
  imports: [CommonModule, RouterLink], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  
  // ⚠️ ¡AÑADIR ESTAS PROPIEDADES! (Resuelve el error TS2339)
  titulo: string = 'Bienvenido al Sistema de Gestión - Diario Ciudadano';
  descripcion: string = 'Utilice esta interfaz para gestionar la base de datos de Corresponsales y generar reportes de auditoría.';
  
  constructor() {
    // Si tuvieras lógica de inicialización.
  }
}