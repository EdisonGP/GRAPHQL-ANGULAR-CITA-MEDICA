import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Calendar, 
  Settings 
} from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="sidebar">
      <div class="brand">
        <lucide-icon [name]="Stethoscope" class="brand-icon"></lucide-icon>
        <span>MediGraph</span>
      </div>
      
      <nav class="nav-links">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <lucide-icon [name]="LayoutDashboard"></lucide-icon>
          <span>Dashboard</span>
        </a>
        <a routerLink="/patients" routerLinkActive="active" class="nav-item">
          <lucide-icon [name]="Users"></lucide-icon>
          <span>Pacientes</span>
        </a>
        <a routerLink="/doctors" routerLinkActive="active" class="nav-item">
          <lucide-icon [name]="Stethoscope"></lucide-icon>
          <span>Médicos</span>
        </a>
        <a routerLink="/appointments" routerLinkActive="active" class="nav-item">
          <lucide-icon [name]="Calendar"></lucide-icon>
          <span>Citas</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <a class="nav-item">
          <lucide-icon [name]="Settings"></lucide-icon>
          <span>Configuración</span>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      height: 100vh;
      background: var(--sidebar-bg);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      top: 0;
    }

    .brand {
      padding: 2rem;
      display: flex;
      items-center: center;
      gap: 0.75rem;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--primary);
    }

    .brand-icon {
      width: 28px;
      height: 28px;
    }

    .nav-links {
      flex: 1;
      padding: 0 1rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      color: var(--text-muted);
      border-radius: 8px;
      margin-bottom: 0.25rem;
      transition: all 0.2s;
      font-weight: 500;
    }

    .nav-item lucide-icon {
      width: 20px;
      height: 20px;
    }

    .nav-item:hover {
      background: var(--background);
      color: var(--text-main);
    }

    .nav-item.active {
      background: var(--sidebar-active);
      color: var(--primary);
    }

    .sidebar-footer {
      padding: 1rem;
      border-top: 1px solid var(--border);
    }
  `]
})
export class SidebarComponent {
  readonly LayoutDashboard = LayoutDashboard;
  readonly Users = Users;
  readonly Stethoscope = Stethoscope;
  readonly Calendar = Calendar;
  readonly Settings = Settings;
}
