import { Injectable, inject } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { Observable, map } from 'rxjs';
import { Paciente, Medico, CitaMedica, Especialidad } from '../models/medical.models';

@Injectable({
  providedIn: 'root',
})
export class GraphQLService {
  private apollo = inject(Apollo);

  // --- QUERIES ---
  getPacientes(): Observable<Paciente[]> {
    return this.apollo
      .watchQuery<{ pacientes: Paciente[] }>({
        query: gql`
          query GetPacientes {
            pacientes {
              pac_id
              pac_identificacion
              pac_nombre
              pac_telefono
              pac_email
              pac_direccion
              pac_estado
            }
          }
        `,
      })
      .valueChanges.pipe(map((result) => (result.data?.pacientes as Paciente[]) || []));
  }

  getMedicos(): Observable<Medico[]> {
    return this.apollo
      .watchQuery<{ medicos: Medico[] }>({
        query: gql`
          query GetMedicos {
            medicos {
              med_id
              med_identificacion
              med_nombre
              med_telefono
              med_email
              med_direccion
              med_estado
            }
          }
        `,
      })
      .valueChanges.pipe(map((result) => (result.data?.medicos as Medico[]) || []));
  }

  getEspecialidades(): Observable<Especialidad[]> {
    return this.apollo
      .watchQuery<{ especialidades: Especialidad[] }>({
        query: gql`
          query GetEspecialidades {
            especialidades {
              esp_id
              esp_nombre
            }
          }
        `,
      })
      .valueChanges.pipe(map((result) => (result.data?.especialidades as Especialidad[]) || []));
  }

  getCitas(): Observable<CitaMedica[]> {
    return this.apollo
      .watchQuery<{ citas_medicas: CitaMedica[] }>({
        query: gql`
          query GetCitas {
            citas_medicas {
              cit_med_id
              cit_med_fecha
              cit_med_agendado
              pacientes {
                pac_nombre
              }
              medicos {
                med_nombre
              }
            }
          }
        `,
      })
      .valueChanges.pipe(map((result) => (result.data?.citas_medicas as CitaMedica[]) || []));
  }

  // --- MUTATIONS ---
  // Paciente
  insertarPaciente(paciente: Paciente) {
    return this.apollo.mutate({
      mutation: gql`
        mutation InsertPaciente($paciente: pacienteInput) {
          insertarPaciente(paciente: $paciente) {
            pac_id
          }
        }
      `,
      variables: { paciente },
      refetchQueries: ['GetPacientes'],
    });
  }

  actualizarPaciente(id: number, paciente: Paciente) {
    return this.apollo.mutate({
      mutation: gql`
        mutation UpdatePaciente($id: Int!, $paciente: pacienteInput) {
          actualizarPaciente(id: $id, paciente: $paciente) {
            pac_id
          }
        }
      `,
      variables: { id, paciente },
      refetchQueries: ['GetPacientes'],
    });
  }

  eliminarPaciente(id: number) {
    return this.apollo.mutate({
      mutation: gql`
        mutation DeletePaciente($id: Int!) {
          eliminarPaciente(id: $id) {
            pac_id
          }
        }
      `,
      variables: { id },
      refetchQueries: ['GetPacientes'],
    });
  }

  // Medico
  insertarMedico(medico: Medico) {
    return this.apollo.mutate({
      mutation: gql`
        mutation InsertMedico($medico: medicoInput) {
          insertarMedico(medico: $medico) {
            med_id
          }
        }
      `,
      variables: { medico },
      refetchQueries: ['GetMedicos'],
    });
  }

  // Cita Medica
  insertarCitaMedica(cita_medica: CitaMedica) {
    return this.apollo.mutate({
      mutation: gql`
        mutation InsertCita($cita_medica: citaMedicaInput) {
          insertarCitaMedica(cita_medica: $cita_medica) {
            cit_med_id
          }
        }
      `,
      variables: { cita_medica },
      refetchQueries: ['GetCitas'],
    });
  }

  actualizarCitaMedica(id: number, cita_medica: CitaMedica) {
    return this.apollo.mutate({
      mutation: gql`
        mutation UpdateCita($id: Int!, $cita_medica: citaMedicaInput) {
          actualizarCitaMedica(id: $id, cita_medica: $cita_medica) {
            cit_med_id
          }
        }
      `,
      variables: { id, cita_medica },
      refetchQueries: ['GetCitas'],
    });
  }
}
