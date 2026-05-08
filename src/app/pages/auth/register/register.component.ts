import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../core/models/user.model';

type PublicRegisterRole = Extract<Role, 'CANDIDAT' | 'RECRUTEUR'>;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  template: `
    <div class="row justify-content-center">
      <div class="col-lg-7">
        <div class="content-card p-4">
          <h1 class="h3 mb-1">Creer un compte</h1>
          <p class="text-muted mb-4">Inscription candidat ou recruteur.</p>
          @if (error) { <div class="alert alert-danger">{{ error }}</div> }
          @if (success) { <div class="alert alert-success">{{ success }}</div> }
          @if (loading) { <div class="alert alert-info">Creation du compte en cours...</div> }
          <form [formGroup]="form" (ngSubmit)="submit()" class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Prenom</label>
              <input class="form-control" formControlName="firstName">
            </div>
            <div class="col-md-6">
              <label class="form-label">Nom</label>
              <input class="form-control" formControlName="lastName">
            </div>
            <div class="col-md-6">
              <label class="form-label">Email</label>
              <input class="form-control" type="email" formControlName="email">
            </div>
            <div class="col-md-6">
              <label class="form-label">Telephone</label>
              <input class="form-control" formControlName="phone">
            </div>
            <div class="col-md-6">
              <label class="form-label">Mot de passe</label>
              <input class="form-control" type="password" formControlName="password">
              @if (form.controls.password.touched && form.controls.password.invalid) {
                <div class="form-text text-danger">Le mot de passe doit contenir au moins 6 caracteres.</div>
              }
            </div>
            <div class="col-md-6">
              <label class="form-label">Role</label>
              <select class="form-select" formControlName="role">
                <option value="CANDIDAT">Candidat</option>
                <option value="RECRUTEUR">Recruteur</option>
              </select>
            </div>
            <div class="col-12">
              <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading">
                @if (loading) { <span class="spinner-border spinner-border-sm me-2"></span> }
                Creer le compte
              </button>
              <a routerLink="/login" class="btn btn-link">Deja inscrit</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  loading = false;
  error = '';
  success = '';

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['CANDIDAT' as PublicRegisterRole, Validators.required]
  });

  submit(): void {
    if (this.loading) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const request = this.form.getRawValue();
    console.log('Register payload', request);

    if ((request.role as Role) === 'ADMIN') {
      this.error = "La creation d'un compte administrateur n'est pas autorisee depuis l'inscription publique.";
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';
    console.time('register-api');

    this.auth.register(request).pipe(
      finalize(() => {
        console.timeEnd('register-api');
        this.loading = false;
      })
    ).subscribe({
      next: () => {
        this.success = 'Compte cree avec succes.';
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Register backend error', error);
        this.error = this.extractErrorMessage(error);
      }
    });
  }

  private extractErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return "Impossible de contacter le backend. Verifiez que Spring Boot est lance et que CORS autorise http://localhost:4200.";
    }
    if (error.status === 403) {
      return 'Acces refuse par le backend.';
    }
    if (error.error?.message) {
      return error.error.message;
    }
    if (typeof error.error === 'string') {
      return error.error;
    }
    if (error.status === 400) {
      return 'Requete invalide. Verifiez les champs du formulaire.';
    }
    return 'Erreur serveur pendant la creation du compte.';
  }
}
