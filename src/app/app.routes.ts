import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'patients', 
    loadComponent: () => import('./features/patients/patient-list.component').then(m => m.PatientListComponent) 
  },
  { 
    path: 'doctors', 
    loadComponent: () => import('./features/doctors/doctor-list.component').then(m => m.DoctorListComponent) 
  },
  { 
    path: 'appointments', 
    loadComponent: () => import('./features/appointments/appointment-list.component').then(m => m.AppointmentListComponent) 
  },
];
