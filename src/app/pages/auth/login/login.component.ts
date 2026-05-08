import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-7 col-lg-5">
        <div class="content-card p-4">
          <h1 class="h3 mb-1">Connexion</h1>
          <p class="text-muted mb-4">Accédez à votre espace recrutement.</p>
          @if (error) { <div class="alert alert-danger">{{ error }}</div> }
          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input class="form-control" formControlName="email" type="email">
            </div>
            <div class="mb-3">
              <label class="form-label">Mot de passe</label>
              <input class="form-control" formControlName="password" type="password">
            </div>
            <button class="btn btn-primary w-100" [disabled]="form.invalid || loading">
              @if (loading) { <span class="spinner-border spinner-border-sm me-2"></span> }
              Se connecter
            </button>
          </form>
          <div class="mt-3 small">Pas de compte ? <a routerLink="/register">Créer un compte</a></div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  loading = false;
  error = '';
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.auth.login(this.form.getRawValue()).subscribe({
      next: (user) => this.router.navigate([user.role === 'ADMIN' ? '/admin/dashboard' : user.role === 'RECRUTEUR' ? '/recruiter/dashboard' : '/candidate/dashboard']),
      error: () => {
        this.error = 'Email ou mot de passe incorrect.';
        this.loading = false;
      }
    });
  }
}
