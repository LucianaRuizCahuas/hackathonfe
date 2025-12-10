// src/app/services/corresponsal.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Corresponsal } from '../models/corresponsal.model';

@Injectable({
  providedIn: 'root'
})
export class CorresponsalService {
  
  // ⚠️ AJUSTA ESTA URL A TU ENDPOINT DE BACKEND
  private apiUrl = 'http://107.21.103.121:8086/api/v1/corresponsales';

  constructor(private http: HttpClient) { }

  /** G-A-I-L: Listar todos (Activos e Inactivos para administración) */
  listarTodos(): Observable<Corresponsal[]> {
    return this.http.get<Corresponsal[]>(this.apiUrl);
  }

  /** Listar solo activos */
  listarActivos(): Observable<Corresponsal[]> {
    return this.http.get<Corresponsal[]>(`${this.apiUrl}/activos`);
  }

  /** Listar por ID */
  obtenerPorId(id: number): Observable<Corresponsal> {
    return this.http.get<Corresponsal>(`${this.apiUrl}/${id}`);
  }

  /** Realizar registro (Crear) */
  crear(corresponsal: Corresponsal): Observable<Corresponsal> {
    // Al crear, no enviamos el ID. El estado es 'A' por defecto en el backend.
    return this.http.post<Corresponsal>(this.apiUrl, corresponsal);
  }

  /** Realizar la actualización */
  actualizar(id: number, corresponsal: Corresponsal): Observable<Corresponsal> {
    return this.http.put<Corresponsal>(`${this.apiUrl}/${id}`, corresponsal);
  }

  /** Realizar el eliminado lógico (PATCH /id/eliminar-logico) */
  eliminarLogico(id: number): Observable<Corresponsal> {
    return this.http.patch<Corresponsal>(`${this.apiUrl}/${id}/eliminar-logico`, null);
  }

  /** Realizar el restaurado lógico (PATCH /id/restaurar-logico) */
  restaurarLogico(id: number): Observable<Corresponsal> {
    return this.http.patch<Corresponsal>(`${this.apiUrl}/${id}/restaurar-logico`, null);
  }

  // --- IMPLEMENTACIÓN ADICIONAL: REPORTE PDF ---

  /** Consumir Reporte PDF */
  generarReportePdf(): Observable<Blob> {
    // El 'responseType' es clave para recibir bytes (el PDF)
    const reportUrl = 'http://localhost:8086/api/v1/reportes/corresponsales/pdf';
    return this.http.get(reportUrl, { responseType: 'blob' });
  }
}