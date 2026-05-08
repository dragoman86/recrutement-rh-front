import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard.service';

@Component({
  selector: 'app-candidate-dashboard',
  standalone: true,
  template: `
    <h1 class="page-title">Dashboard candidat</h1>
    <p class="text-muted">Suivi de vos candidatures et des offres disponibles.</p>
    <div class="row g-3 mb-4">
      @for (card of cards; track card.label) {
        <div class="col-md-3"><div class="card stat-card p-3"><div class="text-muted small">{{ card.label }}</div><div class="h2 mb-0">{{ card.value }}</div></div></div>
      }
    </div>
    <div class="content-card p-4"><h2 class="h5">Prochaines actions</h2><p class="text-muted mb-0">Complétez votre profil, importez votre CV et postulez aux offres publiées.</p></div>
  `
})
export class CandidateDashboardComponent implements OnInit {
  cards: { label: string; value: number }[] = [];
  constructor(private readonly dashboard: DashboardService) {}
  ngOnInit(): void {
    this.dashboard.getCandidateStats().subscribe((stats) => {
      this.cards = [
        { label: 'Mes candidatures', value: stats.applications },
        { label: 'En attente', value: stats.pendingApplications || 0 },
        { label: 'Acceptées', value: stats.acceptedApplications || 0 },
        { label: 'Offres disponibles', value: stats.jobOffers }
      ];
    });
  }
}
