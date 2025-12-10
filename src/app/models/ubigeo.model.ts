// Archivo: src/app/models/ubigeo.model.ts

// 🛑 CRÍTICO: Debe tener la palabra clave 'export' para ser un módulo
export interface Ubigeo {
  code: string; // El código de ubigeo es la clave que usas
  department?: string;
  province?: string;
  district?: string;
}