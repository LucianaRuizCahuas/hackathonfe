import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Corresponsal } from '../../models/corresponsal.model'; 
import { CorresponsalService } from '../../services/corresponsal.service';
import { Ubigeo } from '../../models/ubigeo.model'; 

// 🌟 PASO CRÍTICO 1: Declarar la variable global 'bootstrap'
declare var bootstrap: any; 

@Component({
  selector: 'app-corresponsal',
  standalone: true, 
  imports: [CommonModule, FormsModule, HttpClientModule], 
  templateUrl: './corresponsal.component.html',
  styleUrls: ['./corresponsal.component.css']
})
export class CorresponsalComponent implements OnInit {

  // Variables de Estado y Modelo
  nuevoCorresponsal: Corresponsal = { firstName: '', lastName: '', documentType: '', documentNumber: '', ubigeo: { code: '' } as Ubigeo };
  corresponsales: Corresponsal[] = [];
  cargando: boolean = false;
  
  editandoCorresponsal: Corresponsal | null = null; 

  // INYECCIÓN DE DEPENDENCIA
  constructor(private corresponsalService: CorresponsalService) { }

  ngOnInit(): void {
    this.cargarCorresponsales(); 
  }

  // =======================================================
  //                 OPERACIONES PRINCIPALES
  // =======================================================

  // 1. OBTENER LISTADO (Listar todos)
  cargarCorresponsales(): void {
    this.cargando = true;
    this.corresponsalService.listarTodos().subscribe({
      next: (data) => {
        this.corresponsales = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar corresponsales:', err);
        this.cargando = false;
        alert('Error al conectar con la API o al cargar datos. Revise la consola.'); 
      }
    });
  }

  // 2. CREAR NUEVO CORRESPONSAL
  crearCorresponsal(form: NgForm): void {
    if (form.invalid) {
      alert('Por favor, complete todos los campos obligatorios.');
      return;
    }

    this.corresponsalService.crear(this.nuevoCorresponsal).subscribe({
      next: (corresponsalCreado) => {
        alert(`Corresponsal ${corresponsalCreado.firstName} registrado exitosamente.`);
        this.cargarCorresponsales(); // Recargar la lista
        form.resetForm(); // Limpiar el formulario del HTML
        // Resetear el objeto de enlace
        this.nuevoCorresponsal = { firstName: '', lastName: '', documentType: '', documentNumber: '', ubigeo: { code: '' } as Ubigeo };
      },
      error: (err) => {
        console.error('Error al crear corresponsal:', err);
        alert('Error al crear el corresponsal. El documento podría ser duplicado.');
      }
    });
  }

  // 3. INICIAR EDICIÓN (Prepara el formulario/modal)
  iniciarEdicion(c: Corresponsal): void {
    // CRÍTICO: Creamos una copia profunda.
    this.editandoCorresponsal = JSON.parse(JSON.stringify(c));
    
    // 🌟🌟 PASO CRÍTICO 2: Activar el modal después de que Angular lo renderice 🌟🌟
    setTimeout(() => {
      const modalElement = document.getElementById('editModal');
      
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show(); 
      } else {
        console.error('Error: No se encontró el elemento modal con ID "editModal". Asegúrate de que el ID en el HTML es correcto.');
      }
    }, 0); 
  }

  // 4. ACTUALIZAR EDICIÓN (Cerrar el modal y guardar cambios)
  actualizarEdicion(): void {
    if (!this.editandoCorresponsal || !this.editandoCorresponsal.id) return;

    // Ocultar el modal manualmente antes de la llamada a la API 
    // (Asegura que la UI se vea bien mientras se espera la respuesta)
    const modalElement = document.getElementById('editModal');
    if (modalElement) {
        // Usamos getInstance o creamos uno nuevo para asegurar que podemos ocultarlo
        const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
        modalInstance.hide(); 
    }
    
    this.corresponsalService.actualizar(this.editandoCorresponsal.id, this.editandoCorresponsal).subscribe({
      next: () => {
        alert('Corresponsal actualizado exitosamente.');
        this.editandoCorresponsal = null; // Limpia el objeto de edición
        this.cargarCorresponsales(); // Recarga la lista
      },
      error: (err) => {
        console.error('Error al actualizar:', err);
        alert('Error al actualizar el corresponsal.');
      }
    });
  }

  // 5. ELIMINAR LÓGICO
  eliminar(id: number | undefined): void {
    if (!id || !confirm('¿Está seguro de ELIMINAR LÓGICAMENTE este corresponsal?')) return;

    this.corresponsalService.eliminarLogico(id).subscribe({
      next: () => {
        alert('Corresponsal eliminado lógicamente.');
        this.cargarCorresponsales();
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
        alert('Hubo un error al eliminar lógicamente.');
      }
    });
  }

  // 6. RESTAURAR LÓGICO
  restaurar(id: number | undefined): void {
    if (!id || !confirm('¿Desea RESTAURAR este corresponsal?')) return;

    this.corresponsalService.restaurarLogico(id).subscribe({
      next: () => {
        alert('Corresponsal restaurado.');
        this.cargarCorresponsales();
      },
      error: (err) => {
        console.error('Error al restaurar:', err);
        alert('Hubo un error al restaurar.');
      }
    });
  }
  
  // 7. REPORTE PDF
  descargarReporte(): void {
    alert('Iniciando descarga del reporte PDF...');
    this.corresponsalService.generarReportePdf().subscribe({
      next: (data: Blob) => {
        // Lógica para descargar el archivo (común en Angular)
        const fileURL = window.URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = fileURL;
        link.download = `reporte_corresponsales_${new Date().toISOString()}.pdf`;
        link.click();
        window.URL.revokeObjectURL(fileURL);
        alert('Reporte generado y descargado.');
      },
      error: (err) => {
        console.error('Error al generar PDF:', err);
        alert('Error al generar el reporte PDF. Asegúrese que el Backend está operativo.');
      }
    });
  }

  // =======================================================
  //                    MÉTODOS AUXILIARES
  // =======================================================

  esActivo(c: Corresponsal): boolean { return c.state === 'A'; }
  esInactivo(c: Corresponsal): boolean { return c.state === 'I'; }

  cancelarEdicion(): void {
    this.editandoCorresponsal = null;
  }
}