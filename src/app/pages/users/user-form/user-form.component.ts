import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { Role } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="content-card p-4">
      <h1 class="h4 mb-4">{{ id ? 'Modifier utilisateur' : 'Nouvel utilisateur' }}</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="row g-3">
        <div class="col-md-6"><label class="form-label">Prénom</label><input class="form-control" formControlName="firstName"></div>
        <div class="col-md-6"><label class="form-label">Nom</label><input class="form-control" formControlName="lastName"></div>
        <div class="col-md-6"><label class="form-label">Email</label><input class="form-control" formControlName="email" type="email"></div>
        <div class="col-md-6"><label class="form-label">Téléphone</label><input class="form-control" formControlName="phone"></div>
        <div class="col-md-6"><label class="form-label">Mot de passe</label><input class="form-control" formControlName="password" type="password" [placeholder]="id ? 'Laisser vide pour ne pas changer' : ''"></div>
        <div class="col-md-3"><label class="form-label">Rôle</label><select class="form-select" formControlName="role"><option value="ADMIN">ADMIN</option><option value="RECRUTEUR">RECRUTEUR</option><option value="CANDIDAT">CANDIDAT</option></select></div>
        <div class="col-md-3 d-flex align-items-end"><div class="form-check"><input class="form-check-input" type="checkbox" formControlName="enabled"><label class="form-check-label">Actif</label></div></div>
        <div class="col-12"><button class="btn btn-primary" [disabled]="form.invalid">Enregistrer</button></div>
      </form>
    </div>
  `
})
export class UserFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(UserService);
  id?: number;
  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: [''],
    phone: [''],
    role: ['CANDIDAT' as Role, Validators.required],
    enabled: [true]
  });
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id')) || undefined;
    if (this.id) this.service.findById(this.id).subscribe((u) => this.form.patchValue({ ...u, password: '' }));
  }
  submit(): void {
    const request = this.form.getRawValue();
    const action = this.id ? this.service.update(this.id, request) : this.service.create(request);
    action.subscribe(() => this.router.navigate(['/users']));
  }
}
