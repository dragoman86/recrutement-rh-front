import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { JobOffer } from '../../../core/models/job-offer.model';
import { JobOfferService } from '../../../core/services/job-offer.service';

@Component({
  selector: 'app-job-offer-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div><h1 class="page-title">Offres d'emploi</h1><p class="text-muted mb-0">Création, publication et suivi des offres.</p></div>
      <a class="btn btn-primary" routerLink="/job-offers/new"><i class="bi bi-plus-lg"></i> Nouvelle offre</a>
    </div>
    <div class="content-card p-3">
      @if (!offers.length) { <div class="empty-state">Aucune offre disponible.</div> }
      @else {
        <div class="table-responsive">
          <table class="table table-hover">
            <thead><tr><th>Titre</th><th>Localisation</th><th>Contrat</th><th>Statut</th><th class="text-end">Actions</th></tr></thead>
            <tbody>
              @for (offer of offers; track offer.id) {
                <tr>
                  <td><strong>{{ offer.title }}</strong><div class="small text-muted">{{ offer.requiredSkills }}</div></td>
                  <td>{{ offer.location || '-' }}</td><td>{{ offer.contractType || '-' }}</td>
                  <td><span class="badge" [class]="offer.published ? 'text-bg-success' : 'text-bg-secondary'">{{ offer.published ? 'Publiée' : 'Brouillon' }}</span></td>
                  <td class="text-end">
                    <a class="btn btn-sm btn-outline-primary me-1" [routerLink]="['/job-offers', offer.id]"><i class="bi bi-eye"></i></a>
                    <a class="btn btn-sm btn-outline-secondary me-1" [routerLink]="['/job-offers', offer.id, 'edit']"><i class="bi bi-pencil"></i></a>
                    <button class="btn btn-sm btn-outline-success me-1" (click)="toggle(offer)">{{ offer.published ? 'Dépublier' : 'Publier' }}</button>
                    <button class="btn btn-sm btn-outline-danger" (click)="remove(offer.id)"><i class="bi bi-trash"></i></button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `
})
export class JobOfferListComponent implements OnInit {
  offers: JobOffer[] = [];
  constructor(private readonly service: JobOfferService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.service.findAll().subscribe((offers) => this.offers = offers); }
  toggle(offer: JobOffer): void { (offer.published ? this.service.unpublish(offer.id) : this.service.publish(offer.id)).subscribe(() => this.load()); }
  remove(id: number): void { if (confirm('Supprimer cette offre ?')) this.service.delete(id).subscribe(() => this.load()); }
}
