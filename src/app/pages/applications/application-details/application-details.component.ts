import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { RecruitmentApplication } from '../../../core/models/application.model';
import { ApplicationService } from '../../../core/services/application.service';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [RouterModule],
  template: `
    @if (application) {
      <div class="content-card p-4">
        <h1 class="h4">Candidature #{{ application.id }}</h1>
        <p class="text-muted">{{ application.candidateName }} · {{ application.jobOfferTitle }}</p>
        <dl class="row">
          <dt class="col-sm-3">Statut</dt><dd class="col-sm-9">{{ application.status }}</dd>
          <dt class="col-sm-3">Score</dt><dd class="col-sm-9"><div class="progress"><div class="progress-bar" [style.width.%]="application.score || 0">{{ application.score || 0 }}%</div></div></dd>
          <dt class="col-sm-3">CV</dt><dd class="col-sm-9">{{ application.cvFileName || '-' }}</dd>
          <dt class="col-sm-3">Date</dt><dd class="col-sm-9">{{ application.appliedAt || '-' }}</dd>
        </dl>
        <a class="btn btn-outline-secondary" routerLink="/applications">Retour</a>
      </div>
    }
  `
})
export class ApplicationDetailsComponent implements OnInit {
  application?: RecruitmentApplication;
  constructor(private readonly route: ActivatedRoute, private readonly service: ApplicationService) {}
  ngOnInit(): void { this.service.findById(Number(this.route.snapshot.paramMap.get('id'))).subscribe((item) => this.application = item); }
}
