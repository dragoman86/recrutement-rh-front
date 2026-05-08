import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  roles?: string[];
  public?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="sidebar h-100 d-flex flex-column">
      <div class="brand px-3 py-4">
        <div class="fw-bold text-white">Recrutement RH</div>
        <small>Backend Spring Boot</small>
      </div>
      <nav class="nav flex-column px-2 gap-1">
        @for (item of visibleItems(); track item.route) {
          <a class="nav-link" routerLinkActive="active" [routerLink]="item.route" [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }">
            <i class="bi" [class]="item.icon"></i>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>
    </div>
  `,
  styles: [`
    .sidebar { background: var(--app-sidebar); min-width: 260px; }
    .brand small { color: var(--app-sidebar-muted); }
    .nav-link { color: var(--app-sidebar-muted); border-radius: .55rem; display: flex; gap: .7rem; align-items: center; padding: .75rem .9rem; }
    .nav-link:hover, .nav-link.active { background: rgba(255,255,255,.1); color: #fff; }
  `]
})
export class SidebarComponent {
  private readonly items: MenuItem[] = [
    { label: 'Login', icon: 'bi-box-arrow-in-right', route: '/login', public: true },
    { label: 'Register', icon: 'bi-person-plus', route: '/register', public: true },
    { label: 'Offres publiques', icon: 'bi-briefcase', route: '/public-job-offers', public: true },
    { label: 'Dashboard', icon: 'bi-speedometer2', route: '/admin/dashboard', roles: ['ADMIN'] },
    { label: 'Utilisateurs', icon: 'bi-people', route: '/users', roles: ['ADMIN'] },
    { label: 'Offres', icon: 'bi-briefcase', route: '/job-offers', roles: ['ADMIN'] },
    { label: 'Candidatures', icon: 'bi-file-earmark-text', route: '/applications', roles: ['ADMIN'] },
    { label: 'Dashboard', icon: 'bi-speedometer2', route: '/recruiter/dashboard', roles: ['RECRUTEUR'] },
    { label: 'Mes offres', icon: 'bi-briefcase', route: '/job-offers', roles: ['RECRUTEUR'] },
    { label: 'Candidatures reçues', icon: 'bi-inbox', route: '/applications', roles: ['RECRUTEUR'] },
    { label: 'Profils candidats', icon: 'bi-person-vcard', route: '/candidate-profiles', roles: ['RECRUTEUR'] },
    { label: 'Dashboard', icon: 'bi-speedometer2', route: '/candidate/dashboard', roles: ['CANDIDAT'] },
    { label: 'Offres disponibles', icon: 'bi-search', route: '/public-job-offers', roles: ['CANDIDAT'] },
    { label: 'Mes candidatures', icon: 'bi-journal-check', route: '/my-applications', roles: ['CANDIDAT'] },
    { label: 'Mon profil', icon: 'bi-person', route: '/candidate-profiles/new', roles: ['CANDIDAT'] },
    { label: 'Chatbot', icon: 'bi-chat-dots', route: '/chatbot', roles: ['ADMIN', 'RECRUTEUR', 'CANDIDAT'] }
  ];

  constructor(private readonly auth: AuthService) {}

  visibleItems(): MenuItem[] {
    const user = this.auth.getCurrentUser();
    if (!user) {
      return this.items.filter((item) => item.public);
    }
    return this.items.filter((item) => item.roles?.includes(user.role));
  }
}
