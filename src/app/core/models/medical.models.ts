export interface Paciente {
  pac_id?: number;
  pac_identificacion: string;
  pac_nombre: string;
  pac_telefono: string;
  pac_email: string;
  pac_direccion: string;
  pac_estado?: boolean;
}

export interface Medico {
  med_id?: number;
  esp_id?: number;
  med_identificacion: string;
  med_nombre: string;
  med_telefono: string;
  med_email: string;
  med_direccion: string;
  med_estado?: boolean;
  esp_nombre?: string; // Para inputs
}

export interface Especialidad {
  esp_id: number;
  esp_nombre: string;
  esp_estado: boolean;
}

export interface CitaMedica {
  cit_med_id?: number;
  pac_id: number;
  med_id: number;
  cit_med_fecha: any;
  cit_med_agendado?: boolean;
  cit_med_estado?: boolean;
  pacientes?: Paciente[];
  medicos?: Medico[];
}
