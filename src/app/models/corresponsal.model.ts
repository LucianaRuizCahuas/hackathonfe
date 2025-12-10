import { Ubigeo } from './ubigeo.model'; // 🛑 Importar el modelo Ubigeo

export interface Corresponsal {
  id?: number; // PK
  firstName: string;
  lastName: string;
  
  // 🛑 CRÍTICO: Campos de Documento
  documentType: string; 
  documentNumber: string; 
  
  // 🛑 CRÍTICO: Referencia a la interfaz Ubigeo
  ubigeo: Ubigeo; 
  
  // Campos de Auditoría Lógica
  state?: string; // 'A' o 'I'
  
  // Campos de Auditoría de Tiempo
  creationDate?: string; // Usamos string para las fechas ISO 8601
  updateDate?: string;
  deletionDate?: string | null;
  restorationDate?: string | null;
}