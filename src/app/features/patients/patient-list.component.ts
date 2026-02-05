import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { GraphQLService } from '../../core/services/graphql.service';
import { Paciente } from '../../core/models/medical.models';
import { toSignal } from '@angular/core/rxjs-interop';
import { LucideAngularModule, Plus, Search, Edit2, Trash2, X, AlertCircle } from 'lucide-angular';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="container slide-up">
      <header class="flex justify-between items-center mb-6">
        <div>
          <h1>Gestión de Pacientes</h1>
          <p class="text-muted">Listado y administración de pacientes registrados</p>
        </div>
        <button class="btn btn-primary flex items-center gap-2" (click)="openModal()">
          <lucide-icon [name]="Plus" size="18"></lucide-icon>
          Nuevo Paciente
        </button>
      </header>

      <div class="card">
        <div class="flex items-center gap-4 mb-4">
          <div class="search-box">
            <lucide-icon [name]="Search" size="18" class="search-icon"></lucide-icon>
            <input type="text" placeholder="Buscar por nombre o identificación..." 
                   (input)="searchTerm.set($any($event.target).value)">
          </div>
        </div>

        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Identificación</th>
                <th>Nombre Completo</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (p of filteredPatients(); track p.pac_id) {
                <tr>
                  <td>{{ p.pac_identificacion }}</td>
                  <td><strong>{{ p.pac_nombre }}</strong></td>
                  <td>{{ p.pac_telefono }}</td>
                  <td>{{ p.pac_email }}</td>
                  <td>
                    <span class="badge" [ngClass]="p.pac_estado ? 'badge-success' : 'badge-error'">
                      {{ p.pac_estado ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td>
                    <div class="flex gap-2">
                      <button class="icon-btn" (click)="editPatient(p)">
                        <lucide-icon [name]="Edit2" size="16"></lucide-icon>
                      </button>
                      <button class="icon-btn text-error" (click)="deletePatient(p.pac_id!)">
                        <lucide-icon [name]="Trash2" size="16"></lucide-icon>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="text-center py-8">
                    <p class="text-muted">No se encontraron pacientes.</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal con Señales para Visibilidad -->
      @if (isModalOpen()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal-content card" (click)="$event.stopPropagation()">
            <div class="flex justify-between items-center mb-4">
              <h3>{{ editingId() ? 'Editar Paciente' : 'Registrar Paciente' }}</h3>
              <button class="icon-btn" (click)="closeModal()">
                <lucide-icon [name]="X" size="20"></lucide-icon>
              </button>
            </div>

            <form [formGroup]="patientForm" (ngSubmit)="savePatient()">
              <div class="form-grid">
                <div class="form-group">
                  <label>Identificación</label>
                  <input type="text" formControlName="pac_identificacion" placeholder="Ej: 1712345678"
                         [class.invalid]="isFieldInvalid('pac_identificacion')">
                  @if (isFieldInvalid('pac_identificacion')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      Debe tener 10 dígitos
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Nombre Completo</label>
                  <input type="text" formControlName="pac_nombre" placeholder="Nombre y Apellidos"
                         [class.invalid]="isFieldInvalid('pac_nombre')">
                  @if (isFieldInvalid('pac_nombre')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      El nombre es requerido
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Teléfono</label>
                  <input type="text" formControlName="pac_telefono" placeholder="099xxxxxxx"
                         [class.invalid]="isFieldInvalid('pac_telefono')">
                  @if (isFieldInvalid('pac_telefono')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      El teléfono es requerido
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" formControlName="pac_email" placeholder="correo@ejemplo.com"
                         [class.invalid]="isFieldInvalid('pac_email')">
                  @if (isFieldInvalid('pac_email')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      Email inválido
                    </span>
                  }
                </div>
                <div class="form-group full-width">
                  <label>Dirección</label>
                  <input type="text" formControlName="pac_direccion" placeholder="Calle principal y secundaria"
                         [class.invalid]="isFieldInvalid('pac_direccion')">
                  @if (isFieldInvalid('pac_direccion')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      La dirección es requerida
                    </span>
                  }
                </div>
              </div>

              <div class="flex justify-end gap-2 mt-6">
                <button type="button" class="btn btn-outline" (click)="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">
                  {{ editingId() ? 'Actualizar' : 'Guardar' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .search-box {
      position: relative;
      flex: 1;
      max-width: 400px;
    }
    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }
    .search-box input {
      padding-left: 40px;
    }
    .icon-btn {
      background: none;
      padding: 0.5rem;
      border-radius: 6px;
      color: var(--text-muted);
    }
    .icon-btn:hover {
      background: #f1f5f9;
      color: var(--primary);
    }
    .text-error { color: var(--error); }
    .text-error:hover { color: #b91c1c; }

    /* Modal Styles */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      backdrop-filter: blur(2px);
    }
    .modal-content {
      width: 100%;
      max-width: 600px;
      animation: modalFade 0.2s ease-out;
    }
    @keyframes modalFade {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .full-width { grid-column: span 2; }
  `]
})
export class PatientListComponent {
  private gqlService = inject(GraphQLService);
  private fb = inject(FormBuilder);

  // Lucide Icons
  readonly Plus = Plus;
  readonly Search = Search;
  readonly Edit2 = Edit2;
  readonly Trash2 = Trash2;
  readonly X = X;
  readonly AlertCircle = AlertCircle;

  // Signals
  patients = toSignal(this.gqlService.getPacientes(), { initialValue: [] });
  searchTerm = signal('');
  isModalOpen = signal(false);
  editingId = signal<number | null>(null);

  //Busqueda de pacientes
  filteredPatients = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.patients().filter(p => 
      p.pac_nombre.toLowerCase().includes(term) || 
      p.pac_identificacion.includes(term)
    );
  });

  //Formulario de pacientes
  patientForm = this.fb.group({
    pac_identificacion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    pac_nombre: ['', Validators.required],
    pac_telefono: ['', Validators.required],
    pac_email: ['', [Validators.required, Validators.email]],
    pac_direccion: ['', Validators.required],
  });

  isFieldInvalid(field: string): boolean {
    const control = this.patientForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.editingId.set(null);
    this.patientForm.reset();
  }

  editPatient(p: Paciente) {
    this.editingId.set(p.pac_id!);
    this.patientForm.patchValue(p as any);
    this.openModal();
  }

  savePatient() {
    // 1. Validar
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }
    
    // 2. Si pasó la validación
    const patientData = this.patientForm.value as Paciente;
    const action = this.editingId() 
      ? this.gqlService.actualizarPaciente(this.editingId()!, patientData)
      : this.gqlService.insertarPaciente(patientData);

    action.subscribe({
      next: () => {
        alert('Guardado exitosamente');
        this.closeModal();
      },
      error: (err) => console.error('Error saving patient:', err)
    });
}
  deletePatient(id: number) {
    if (confirm('¿Está seguro de eliminar este paciente? (Se marcará como inactivo)')) {
      this.gqlService.eliminarPaciente(id).subscribe({
        error: (err) => console.error('Error deleting patient:', err)
      });
    }
  }
}
