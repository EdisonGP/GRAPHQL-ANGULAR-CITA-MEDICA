import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { GraphQLService } from '../../core/services/graphql.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { LucideAngularModule, Calendar, Plus, User, Stethoscope, Clock, X, AlertCircle } from 'lucide-angular';
import { CitaMedica } from '../../core/models/medical.models';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="container slide-up">
      <header class="flex justify-between items-center mb-6">
        <div>
          <h1>Agenda de Citas</h1>
          <p class="text-muted">Gestión de citas médicas y disponibilidad</p>
        </div>
        <button class="btn btn-primary flex items-center gap-2" (click)="isModalOpen.set(true)">
          <lucide-icon [name]="Plus" size="18"></lucide-icon>
          Agendar Cita
        </button>
      </header>

      <div class="card">
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Paciente</th>
                <th>Fecha y Hora</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (c of appointments(); track c.cit_med_id) {
                <tr>
                  <td>
                    <div class="flex items-center gap-2">
                      <lucide-icon [name]="Stethoscope" size="16" class="text-primary"></lucide-icon>
                      {{ (c.medicos && c.medicos[0]?.med_nombre) || 'Médico no asignado' }}
                    </div>
                  </td>
                  <td>
                    <div class="flex items-center gap-2">
                      <lucide-icon [name]="User" size="16" class="text-muted"></lucide-icon>
                      {{ (c.pacientes && c.pacientes[0]?.pac_nombre) || 'Paciente no asignado' }}
                    </div>
                  </td>
                  <td>
                    <div class="flex items-center gap-2">
                      <lucide-icon [name]="Clock" size="16" class="text-muted"></lucide-icon>
                      {{ c.cit_med_fecha | date:'medium' }}
                    </div>
                  </td>
                  <td>
                    <span class="badge badge-success">Agendada</span>
                  </td>
                  <td>
                    <button class="icon-btn" (click)="editAppointment(c)">Reagendar</button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="5" class="text-center py-8">No hay citas pendientes.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal Agendar -->
      @if (isModalOpen()) {
        <div class="modal-overlay" (click)="isModalOpen.set(false)">
          <div class="modal-content card" (click)="$event.stopPropagation()">
            <div class="flex justify-between items-center mb-4">
              <h3>{{ editingId() ? 'Reconfigurar Cita' : 'Nueva Cita Médica' }}</h3>
              <button class="icon-btn" (click)="closeModal()">
                <lucide-icon [name]="X" size="20"></lucide-icon>
              </button>
            </div>

            <form [formGroup]="appointmentForm" (ngSubmit)="saveAppointment()">
              <div class="form-group">
                <label>Paciente</label>
                <select formControlName="pac_id" [class.invalid]="isFieldInvalid('pac_id')">
                  <option value="">Seleccione un paciente</option>
                  @for (p of patients(); track p.pac_id) {
                    <option [value]="p.pac_id">{{ p.pac_nombre }}</option>
                  }
                </select>
                @if (isFieldInvalid('pac_id')) {
                  <span class="error-message">
                    <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                    Debe seleccionar un paciente
                  </span>
                }
              </div>

              <div class="form-group">
                <label>Médico Especialista</label>
                <select formControlName="med_id" [class.invalid]="isFieldInvalid('med_id')">
                  <option value="">Seleccione un médico</option>
                  @for (m of doctors(); track m.med_id) {
                    <option [value]="m.med_id">{{ m.med_nombre }}</option>
                  }
                </select>
                @if (isFieldInvalid('med_id')) {
                  <span class="error-message">
                    <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                    Debe seleccionar un médico especialista
                  </span>
                }
              </div>

              <div class="form-group">
                <label>Fecha y Hora</label>
                <input type="datetime-local" formControlName="cit_med_fecha"
                       [class.invalid]="isFieldInvalid('cit_med_fecha')">
                @if (isFieldInvalid('cit_med_fecha')) {
                  <span class="error-message">
                    <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                    La fecha y hora son obligatorias
                  </span>
                }
              </div>

              <div class="flex justify-end gap-2 mt-6">
                <button type="button" class="btn btn-outline" (click)="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">
                  {{ editingId() ? 'Actualizar Cita' : 'Configurar Cita' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .text-primary { color: var(--primary); }
    .modal-overlay {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
    }
    .modal-content { width: 100%; max-width: 500px; }
    .icon-btn { background: none; color: var(--primary); font-weight: 500; font-size: 0.875rem; }
  `]
})
export class AppointmentListComponent {
  private gqlService = inject(GraphQLService);
  private fb = inject(FormBuilder);

  readonly Calendar = Calendar;
  readonly Plus = Plus;
  readonly User = User;
  readonly Stethoscope = Stethoscope;
  readonly Clock = Clock;
  readonly X = X;
  readonly AlertCircle = AlertCircle;

  appointments = toSignal(this.gqlService.getCitas(), { initialValue: [] });
  patients = toSignal(this.gqlService.getPacientes(), { initialValue: [] });
  doctors = toSignal(this.gqlService.getMedicos(), { initialValue: [] });

  // Signals
  isModalOpen = signal(false);
  editingId = signal<number | null>(null);

  appointmentForm = this.fb.group({
    pac_id: ['', Validators.required],
    med_id: ['', Validators.required],
    cit_med_fecha: ['', Validators.required],
  });

  isFieldInvalid(field: string): boolean {
    const control = this.appointmentForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

   openModal() {
      this.isModalOpen.set(true);
    }
  
    closeModal() {
      this.isModalOpen.set(false);
      this.editingId.set(null);
      this.appointmentForm.reset();
    }
  
    editAppointment(c: CitaMedica) {
      this.editingId.set(c.cit_med_id!);
      
      // Formatear la fecha para el input datetime-local (YYYY-MM-DDTHH:mm)
      const date = new Date(c.cit_med_fecha);
      const formattedDate = date.toISOString().slice(0, 16);
      
      this.appointmentForm.patchValue({
        pac_id: c.pac_id as any,
        med_id: c.med_id as any,
        cit_med_fecha: formattedDate
      });
      this.openModal();
    }

  saveAppointment() {
    // 1. Validar
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }
    
    // 2. Si pasó la validación
    const data = this.appointmentForm.value;
    const appointmentData = {
      pac_id: Number(data.pac_id),
      med_id: Number(data.med_id),
      cit_med_fecha: data.cit_med_fecha
    } as CitaMedica;

    const action = this.editingId() 
      ? this.gqlService.actualizarCitaMedica(this.editingId()!, appointmentData)
      : this.gqlService.insertarCitaMedica(appointmentData);

    action.subscribe({
      next: () => {
        alert(this.editingId() ? 'Cita actualizada exitosamente' : 'Cita agendada exitosamente');
        this.closeModal();
      },
      error: (err) => console.error('Error saving appointment:', err)
    });
}


}
