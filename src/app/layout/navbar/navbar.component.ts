import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="navbar navbar-expand bg-white border-bottom px-3 sticky-top">
      <button class="btn btn-outline-secondary d-lg-none me-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileSidebar">
        <i class="bi bi-list"></i>
      </button>
      <div>
        <div class="fw-semibold">Système Intelligent de Recrutement</div>
        <small class="text-muted">AI + Microservices</small>
      </div>
      <div class="ms-auto d-flex align-items-center gap-3">
        @if (auth.getCurrentUser(); as user) {
          <span class="badge text-bg-light border">{{ user.role }}</span>
          <span class="small text-muted d-none d-md-inline">{{ user.firstName }} {{ user.lastName }}</span>
          <button class="btn btn-sm btn-outline-danger" (click)="logout()"><i class="bi bi-box-arrow-right"></i></button>
        } @else {
          <a class="btn btn-sm btn-outline-primary" routerLink="/login">Login</a>
        }
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public readonly auth: AuthService, private readonly router: Router) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
