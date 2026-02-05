import { Component, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GraphQLService } from '../../core/services/graphql.service';
import { LucideAngularModule, Users, Stethoscope, Calendar } from 'lucide-angular';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="container slide-up">
      <header class="mb-4">
        <h1>Dashboard Hospitalario</h1>
        <p class="text-muted">Resumen actual de operaciones médicas</p>
      </header>

      <div class="summary-grid">
        <div class="card stat-card">
          <div class="flex justify-between items-center">
            <div>
              <p class="label">Pacientes Activos</p>
              <h2 class="value">{{ patientsCount() }}</h2>
            </div>
            <div class="icon-bg blue">
              <lucide-icon [name]="Users"></lucide-icon>
            </div>
          </div>
        </div>

        <div class="card stat-card">
          <div class="flex justify-between items-center">
            <div>
              <p class="label">Total Médicos</p>
              <h2 class="value">{{ doctorsCount() }}</h2>
            </div>
            <div class="icon-bg green">
              <lucide-icon [name]="Stethoscope"></lucide-icon>
            </div>
          </div>
        </div>

        <div class="card stat-card">
          <div class="flex justify-between items-center">
            <div>
              <p class="label">Citas del Mes</p>
              <h2 class="value">{{ appointmentsCount() }}</h2>
            </div>
            <div class="icon-bg purple">
              <lucide-icon [name]="Calendar"></lucide-icon>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>Próximas Citas</h3>
        <p class="text-muted mb-4">Mantenimiento preventivo y consultas generales</p>
        
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Médico</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (cita of citas(); track cita.cit_med_id) {
                <tr>
                  <td>{{ (cita.pacientes && cita.pacientes[0]?.pac_nombre) || 'N/A' }}</td>
                  <td>{{ (cita.medicos && cita.medicos[0]?.med_nombre) || 'N/A' }}</td>
                  <td>{{ cita.cit_med_fecha | date:'mediumDate' }}</td>
                  <td>
                    <span class="badge" [ngClass]="cita.cit_med_agendado ? 'badge-success' : 'badge-error'">
                      {{ cita.cit_med_agendado ? 'Agendado' : 'Pendiente' }}
                    </span>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="text-center py-4">No hay citas registradas.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .mb-4 { margin-bottom: 2rem; }
    .text-muted { color: var(--text-muted); font-size: 0.875rem; }
    
    .stat-card .label {
      font-size: 0.875rem;
      color: var(--text-muted);
      margin-bottom: 0.25rem;
    }
    
    .stat-card .value {
      font-size: 1.875rem;
      font-weight: 700;
    }

    .icon-bg {
      padding: 0.75rem;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .icon-bg.blue { background: #e0f2fe; color: #0284c7; }
    .icon-bg.green { background: #dcfce7; color: #166534; }
    .icon-bg.purple { background: #f3e8ff; color: #7e22ce; }

    .slide-up {
      animation: slideUp 0.5s ease-out;
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class DashboardComponent {
  private gqlService = inject(GraphQLService);

  readonly Users = Users;
  readonly Stethoscope = Stethoscope;
  readonly Calendar = Calendar;

  // Signals from Observables
  pacientes = toSignal(this.gqlService.getPacientes(), { initialValue: [] });
  medicos = toSignal(this.gqlService.getMedicos(), { initialValue: [] });
  citas = toSignal(this.gqlService.getCitas(), { initialValue: [] });

  patientsCount = computed(() => this.pacientes().length);
  doctorsCount = computed(() => this.medicos().length);
  appointmentsCount = computed(() => this.citas().length);
}
