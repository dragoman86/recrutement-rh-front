import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardStats } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <h1 class="page-title">Dashboard administrateur</h1>
    <p class="text-muted">Vue globale de la plateforme.</p>
    <div class="row g-3 mb-4">
      @for (card of cards; track card.label) {
        <div class="col-md-3">
          <div class="card stat-card p-3">
            <div class="text-muted small">{{ card.label }}</div>
            <div class="h2 mb-0">{{ card.value }}</div>
          </div>
        </div>
      }
    </div>
    <div class="content-card p-4">
      <h2 class="h5">Activité récente</h2>
      <p class="text-muted mb-0">Les statistiques sont calculées depuis les listes backend disponibles.</p>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats = { users: 0, jobOffers: 0, applications: 0, candidates: 0 };
  cards: { label: string; value: number }[] = [];

  constructor(private readonly dashboard: DashboardService) {}

  ngOnInit(): void {
    this.dashboard.getAdminStats().subscribe((stats) => {
      this.stats = stats;
      this.cards = [
        { label: 'Utilisateurs', value: stats.users },
        { label: 'Offres', value: stats.jobOffers },
        { label: 'Candidatures', value: stats.applications },
        { label: 'Candidats', value: stats.candidates }
      ];
    });
  }
}
