import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard.service';

@Component({
  selector: 'app-recruiter-dashboard',
  standalone: true,
  template: `
    <h1 class="page-title">Dashboard recruteur</h1>
    <p class="text-muted">Suivi des offres, candidatures reçues et scores.</p>
    <div class="row g-3 mb-4">
      @for (card of cards; track card.label) {
        <div class="col-md-3"><div class="card stat-card p-3"><div class="text-muted small">{{ card.label }}</div><div class="h2 mb-0">{{ card.value }}</div></div></div>
      }
    </div>
    <div class="content-card p-4"><h2 class="h5">Meilleurs scores</h2><p class="text-muted mb-0">Les meilleurs profils seront enrichis à partir des candidatures scorées.</p></div>
  `
})
export class RecruiterDashboardComponent implements OnInit {
  cards: { label: string; value: number }[] = [];
  constructor(private readonly dashboard: DashboardService) {}
  ngOnInit(): void {
    this.dashboard.getRecruiterStats().subscribe((stats) => {
      this.cards = [
        { label: 'Mes offres', value: stats.jobOffers },
        { label: 'Candidatures reçues', value: stats.applications },
        { label: 'En attente', value: stats.pendingApplications || 0 },
        { label: 'Offres publiées', value: stats.publishedOffers || 0 }
      ];
    });
  }
}
