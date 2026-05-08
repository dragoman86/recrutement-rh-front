import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobOfferService } from '../../../core/services/job-offer.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-job-offer-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="content-card p-4">
      <h1 class="h4 mb-4">{{ id ? 'Modifier offre' : 'Nouvelle offre' }}</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="row g-3">
        <div class="col-md-8"><label class="form-label">Titre</label><input class="form-control" formControlName="title"></div>
        <div class="col-md-4"><label class="form-label">Localisation</label><input class="form-control" formControlName="location"></div>
        <div class="col-md-6"><label class="form-label">Niveau d'expérience</label><input class="form-control" formControlName="experienceLevel"></div>
        <div class="col-md-6"><label class="form-label">Type de contrat</label><input class="form-control" formControlName="contractType"></div>
        <div class="col-12"><label class="form-label">Compétences requises</label><textarea class="form-control" rows="2" formControlName="requiredSkills"></textarea></div>
        <div class="col-12"><label class="form-label">Description</label><textarea class="form-control" rows="5" formControlName="description"></textarea></div>
        <div class="col-md-6"><label class="form-label">ID recruteur</label><input class="form-control" type="number" formControlName="recruiterId"></div>
        <div class="col-md-6 d-flex align-items-end"><div class="form-check"><input class="form-check-input" type="checkbox" formControlName="published"><label class="form-check-label">Publier</label></div></div>
        <div class="col-12"><button class="btn btn-primary" [disabled]="form.invalid">Enregistrer</button></div>
      </form>
    </div>
  `
})
export class JobOfferFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(JobOfferService);
  private readonly auth = inject(AuthService);
  id?: number;
  form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    requiredSkills: ['', Validators.required],
    experienceLevel: [''],
    contractType: [''],
    location: [''],
    published: [false],
    recruiterId: [this.auth.getCurrentUser()?.userId || 0, [Validators.required, Validators.min(1)]]
  });
  ngOnInit(): void { this.id = Number(this.route.snapshot.paramMap.get('id')) || undefined; if (this.id) this.service.findById(this.id).subscribe((offer) => this.form.patchValue(offer)); }
  submit(): void { const action = this.id ? this.service.update(this.id, this.form.getRawValue()) : this.service.create(this.form.getRawValue()); action.subscribe(() => this.router.navigate(['/job-offers'])); }
}
