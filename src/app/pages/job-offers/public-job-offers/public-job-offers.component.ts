import { Component, OnInit } from '@angular/core';
import { JobOffer } from '../../../core/models/job-offer.model';
import { JobOfferService } from '../../../core/services/job-offer.service';
import { ApplicationService } from '../../../core/services/application.service';
import { CandidateProfileService } from '../../../core/services/candidate-profile.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-public-job-offers',
  standalone: true,
  template: `
    <h1 class="page-title">Offres disponibles</h1>
    <p class="text-muted">Consultez les offres publiées et postulez en ligne.</p>
    <div class="row g-3">
      @for (offer of offers; track offer.id) {
        <div class="col-lg-6">
          <div class="content-card p-4 h-100">
            <h2 class="h5">{{ offer.title }}</h2>
            <p class="text-muted">{{ offer.location || '-' }} · {{ offer.contractType || '-' }}</p>
            <p>{{ offer.description }}</p>
            <div class="small mb-3"><strong>Compétences :</strong> {{ offer.requiredSkills }}</div>
            <button class="btn btn-primary" (click)="apply(offer.id)" [disabled]="!canApply()">Postuler</button>
          </div>
        </div>
      } @empty {
        <div class="col-12"><div class="empty-state">Aucune offre publiée.</div></div>
      }
    </div>
  `
})
export class PublicJobOffersComponent implements OnInit {
  offers: JobOffer[] = [];
  constructor(private readonly offersService: JobOfferService, private readonly apps: ApplicationService, private readonly profiles: CandidateProfileService, private readonly auth: AuthService) {}
  ngOnInit(): void { this.offersService.findPublished().subscribe((offers) => this.offers = offers); }
  canApply(): boolean { return this.auth.hasRole('CANDIDAT'); }
  apply(jobOfferId: number): void {
    const userId = this.auth.getCurrentUser()?.userId;
    if (!userId) return alert('Connectez-vous comme candidat.');
    this.profiles.findAll().subscribe((profiles) => {
      const profile = profiles.find((item) => item.userId === userId);
      if (!profile) return alert('Créez votre profil candidat avant de postuler.');
      this.apps.create({ candidateId: profile.id, jobOfferId }).subscribe(() => alert('Candidature envoyée.'));
    });
  }
}
