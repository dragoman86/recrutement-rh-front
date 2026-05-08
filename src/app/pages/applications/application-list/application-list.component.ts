import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ApplicationStatus, RecruitmentApplication } from '../../../core/models/application.model';
import { ApplicationService } from '../../../core/services/application.service';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h1 class="page-title">Candidatures</h1>
    <p class="text-muted">Suivi, statuts et scoring automatique.</p>
    <div class="content-card p-3">
      @if (!applications.length) { <div class="empty-state">Aucune candidature.</div> }
      @else {
        <div class="table-responsive">
          <table class="table table-hover">
            <thead><tr><th>Candidat</th><th>Offre</th><th>Statut</th><th>Score</th><th class="text-end">Actions</th></tr></thead>
            <tbody>
              @for (app of applications; track app.id) {
                <tr>
                  <td>{{ app.candidateName || ('Candidat #' + app.candidateId) }}</td>
                  <td>{{ app.jobOfferTitle || ('Offre #' + app.jobOfferId) }}</td>
                  <td><span class="badge" [class]="statusClass(app.status)">{{ app.status }}</span></td>
                  <td><div class="progress"><div class="progress-bar" [style.width.%]="app.score || 0">{{ app.score || 0 }}%</div></div></td>
                  <td class="text-end">
                    <select class="form-select form-select-sm d-inline-block w-auto me-1" [value]="app.status" (change)="changeStatus(app.id, $any($event.target).value)">
                      <option value="EN_ATTENTE">EN_ATTENTE</option><option value="PRESELECTIONNE">PRESELECTIONNE</option><option value="REFUSE">REFUSE</option><option value="ACCEPTE">ACCEPTE</option>
                    </select>
                    <button class="btn btn-sm btn-outline-primary me-1" (click)="score(app.id)">Score</button>
                    <a class="btn btn-sm btn-outline-secondary" [routerLink]="['/applications', app.id]"><i class="bi bi-eye"></i></a>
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
export class ApplicationListComponent implements OnInit {
  applications: RecruitmentApplication[] = [];
  constructor(private readonly service: ApplicationService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.service.findAll().subscribe((items) => this.applications = items); }
  changeStatus(id: number, status: ApplicationStatus): void { this.service.updateStatus(id, status).subscribe(() => this.load()); }
  score(id: number): void { this.service.calculateScore(id).subscribe(() => this.load()); }
  statusClass(status: ApplicationStatus): string {
    return status === 'ACCEPTE' ? 'text-bg-success' : status === 'REFUSE' ? 'text-bg-danger' : status === 'PRESELECTIONNE' ? 'text-bg-primary' : 'text-bg-warning';
  }
}
