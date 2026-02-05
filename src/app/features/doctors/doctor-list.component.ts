import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { GraphQLService } from '../../core/services/graphql.service';
import { Medico } from '../../core/models/medical.models';
import { toSignal } from '@angular/core/rxjs-interop';
import { LucideAngularModule, Stethoscope, Search, MapPin, Phone, Mail, Plus, X, AlertCircle } from 'lucide-angular';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="container slide-up">
      <header class="flex justify-between items-center mb-6">
        <div>
          <h1>Cuerpo Médico</h1>
          <p class="text-muted">Directorio de especialistas y personal médico</p>
        </div>
        <button class="btn btn-primary flex items-center gap-2" (click)="isModalOpen.set(true)">
          <lucide-icon [name]="Plus" size="18"></lucide-icon>
          Nuevo Médico
        </button>
      </header>

      <div class="flex items-center gap-4 mb-6">
        <div class="search-box">
          <lucide-icon [name]="Search" size="18" class="search-icon"></lucide-icon>
          <input type="text" placeholder="Buscar especialista..." 
                 (input)="searchTerm.set($any($event.target).value)">
        </div>
      </div>

      <div class="doctors-grid">
        @for (m of filteredDoctors(); track m.med_id) {
          <div class="card doctor-card">
            <div class="doctor-header">
              <div class="avatar-placeholder">
                <lucide-icon [name]="Stethoscope" size="32"></lucide-icon>
              </div>
              <div class="doctor-info">
                <h3>{{ m.med_nombre }}</h3>
                <span class="specialty-badge">Especialista</span>
              </div>
            </div>
            
            <div class="doctor-body">
              <div class="contact-item">
                <lucide-icon [name]="Mail" size="16"></lucide-icon>
                <span>{{ m.med_email }}</span>
              </div>
              <div class="contact-item">
                <lucide-icon [name]="Phone" size="16"></lucide-icon>
                <span>{{ m.med_telefono }}</span>
              </div>
              <div class="contact-item">
                <lucide-icon [name]="MapPin" size="16"></lucide-icon>
                <span>{{ m.med_direccion }}</span>
              </div>
            </div>

            <div class="doctor-footer">
              <button class="btn btn-outline full-width">Ver Perfil</button>
            </div>
          </div>
        } @empty {
          <div class="full-width text-center py-8">
            <p class="text-muted">No se encontraron médicos.</p>
          </div>
        }
      </div>

      <!-- Modal Nuevo Médico -->
      @if (isModalOpen()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal-content card" (click)="$event.stopPropagation()">
            <div class="flex justify-between items-center mb-4">
              <h3>Registrar Nuevo Médico</h3>
              <button class="icon-btn" (click)="closeModal()">
                <lucide-icon [name]="X" size="20"></lucide-icon>
              </button>
            </div>

            <form [formGroup]="doctorForm" (ngSubmit)="saveDoctor()">
              <div class="form-grid">
                <div class="form-group">
                  <label>Identificación</label>
                  <input type="text" formControlName="med_identificacion" placeholder="Ej: 1712345678"
                         [class.invalid]="isFieldInvalid('med_identificacion')">
                  @if (isFieldInvalid('med_identificacion')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      Identificación requerida (10 dígitos)
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Nombre Completo</label>
                  <input type="text" formControlName="med_nombre" placeholder="Nombre y Apellidos"
                         [class.invalid]="isFieldInvalid('med_nombre')">
                  @if (isFieldInvalid('med_nombre')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      El nombre es requerido
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Especialidad</label>
                  <select formControlName="esp_nombre" [class.invalid]="isFieldInvalid('esp_nombre')">
                    <option value="">Seleccione especialidad</option>
                    @for (e of specialties(); track e.esp_id) {
                      <option [value]="e.esp_nombre">{{ e.esp_nombre }}</option>
                    }
                  </select>
                  @if (isFieldInvalid('esp_nombre')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      Seleccione una especialidad
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" formControlName="med_email" placeholder="correo@ejemplo.com"
                         [class.invalid]="isFieldInvalid('med_email')">
                  @if (isFieldInvalid('med_email')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      Email inválido
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Teléfono</label>
                  <input type="text" formControlName="med_telefono" placeholder="099xxxxxxx"
                         [class.invalid]="isFieldInvalid('med_telefono')">
                  @if (isFieldInvalid('med_telefono')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      El teléfono es requerido
                    </span>
                  }
                </div>
                <div class="form-group">
                  <label>Dirección</label>
                  <input type="text" formControlName="med_direccion" placeholder="Dirección del consultorio"
                         [class.invalid]="isFieldInvalid('med_direccion')">
                  @if (isFieldInvalid('med_direccion')) {
                    <span class="error-message">
                      <lucide-icon [name]="AlertCircle" size="12"></lucide-icon>
                      La dirección es requerida
                    </span>
                  }
                </div>
              </div>

              <div class="flex justify-end gap-2 mt-6">
                <button type="button" class="btn btn-outline" (click)="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">Guardar Médico</button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .doctors-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .doctor-card {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      transition: transform 0.2s;
    }
    .doctor-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    .doctor-header {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    .avatar-placeholder {
      width: 64px;
      height: 64px;
      background: #f0f9ff;
      color: var(--primary);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .specialty-badge {
      font-size: 0.75rem;
      background: #e0f2fe;
      color: #0369a1;
      padding: 0.125rem 0.5rem;
      border-radius: 9999px;
      font-weight: 600;
    }
    .doctor-body {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .full-width { width: 100%; }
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
    .modal-overlay {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
      backdrop-filter: blur(2px);
    }
    .modal-content {
      width: 100%;
      max-width: 600px;
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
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
  `]
})
export class DoctorListComponent {
  private gqlService = inject(GraphQLService);

  readonly Stethoscope = Stethoscope;
  readonly Search = Search;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Plus = Plus;
  readonly X = X;
  readonly AlertCircle = AlertCircle;

  private fb = inject(FormBuilder);

  doctors = toSignal(this.gqlService.getMedicos(), { initialValue: [] });
  specialties = toSignal(this.gqlService.getEspecialidades(), { initialValue: [] });
  searchTerm = signal('');
  isModalOpen = signal(false);

  doctorForm = this.fb.group({
    med_identificacion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    med_nombre: ['', Validators.required],
    esp_nombre: ['', Validators.required],
    med_telefono: ['', Validators.required],
    med_email: ['', [Validators.required, Validators.email]],
    med_direccion: ['', Validators.required],
  });

  isFieldInvalid(field: string): boolean {
    const control = this.doctorForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveDoctor() {
    if (this.doctorForm.invalid) {
      this.doctorForm.markAllAsTouched();
      return;
    }
    
    this.gqlService.insertarMedico(this.doctorForm.value as Medico).subscribe({
      next: () => {
        this.closeModal();
      },
      error: (err) => console.error('Error saving doctor:', err)
    });
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.doctorForm.reset({ esp_nombre: '' });
  }

  filteredDoctors = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.doctors().filter(d => 
      d.med_nombre.toLowerCase().includes(term) || 
      d.med_email.toLowerCase().includes(term)
    );
  });
}
