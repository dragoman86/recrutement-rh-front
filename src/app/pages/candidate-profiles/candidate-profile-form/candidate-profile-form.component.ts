import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CandidateProfileService } from '../../../core/services/candidate-profile.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-candidate-profile-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="content-card p-4">
      <h1 class="h4 mb-4">{{ id ? 'Modifier profil candidat' : 'Créer profil candidat' }}</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="row g-3">
        <div class="col-md-4"><label class="form-label">ID utilisateur</label><input class="form-control" type="number" formControlName="userId"></div>
        <div class="col-md-4"><label class="form-label">Années d'expérience</label><input class="form-control" type="number" formControlName="experienceYears"></div>
        <div class="col-md-4"><label class="form-label">Niveau d'étude</label><input class="form-control" formControlName="educationLevel"></div>
        <div class="col-12"><label class="form-label">Compétences</label><textarea class="form-control" rows="4" formControlName="skills"></textarea></div>
        <div class="col-12"><button class="btn btn-primary" [disabled]="form.invalid">Enregistrer</button></div>
      </form>
    </div>
  `
})
export class CandidateProfileFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(CandidateProfileService);
  private readonly auth = inject(AuthService);
  id?: number;
  form = this.fb.group({
    userId: [this.auth.getCurrentUser()?.userId || 0, [Validators.required, Validators.min(1)]],
    skills: ['', Validators.required],
    experienceYears: [0],
    educationLevel: ['']
  });
  ngOnInit(): void { this.id = Number(this.route.snapshot.paramMap.get('id')) || undefined; if (this.id) this.service.findById(this.id).subscribe((profile) => this.form.patchValue(profile)); }
  submit(): void { const action = this.id ? this.service.update(this.id, this.form.getRawValue()) : this.service.create(this.form.getRawValue()); action.subscribe(() => this.router.navigate(['/candidate-profiles'])); }
}
