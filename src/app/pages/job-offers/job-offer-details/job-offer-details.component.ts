import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { JobOffer } from '../../../core/models/job-offer.model';
import { JobOfferService } from '../../../core/services/job-offer.service';

@Component({
  selector: 'app-job-offer-details',
  standalone: true,
  imports: [RouterModule],
  template: `
    @if (offer) {
      <div class="content-card p-4">
        <span class="badge mb-2" [class]="offer.published ? 'text-bg-success' : 'text-bg-secondary'">{{ offer.published ? 'Publiée' : 'Brouillon' }}</span>
        <h1 class="h3">{{ offer.title }}</h1>
        <p class="text-muted">{{ offer.location || '-' }} · {{ offer.contractType || '-' }} · {{ offer.experienceLevel || '-' }}</p>
        <h2 class="h6">Compétences</h2><p>{{ offer.requiredSkills }}</p>
        <h2 class="h6">Description</h2><p class="white-space-pre-line">{{ offer.description }}</p>
        <a class="btn btn-outline-secondary" routerLink="/job-offers">Retour</a>
      </div>
    }
  `
})
export class JobOfferDetailsComponent implements OnInit {
  offer?: JobOffer;
  constructor(private readonly route: ActivatedRoute, private readonly service: JobOfferService) {}
  ngOnInit(): void { this.service.findById(Number(this.route.snapshot.paramMap.get('id'))).subscribe((offer) => this.offer = offer); }
}
