import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CandidateProfile } from '../../../core/models/candidate-profile.model';
import { CandidateProfileService } from '../../../core/services/candidate-profile.service';

@Component({
  selector: 'app-candidate-profile-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="d-flex justify-content-between mb-3">
      <div><h1 class="page-title">Profils candidats</h1><p class="text-muted mb-0">Compétences, CV et expérience.</p></div>
      <a class="btn btn-primary" routerLink="/candidate-profiles/new"><i class="bi bi-plus-lg"></i> Nouveau profil</a>
    </div>
    <div class="row g-3">
      @for (profile of profiles; track profile.id) {
        <div class="col-md-6 col-xl-4">
          <div class="content-card p-4 h-100">
            <h2 class="h5">{{ profile.candidateName || ('Utilisateur #' + profile.userId) }}</h2>
            <p class="text-muted">{{ profile.educationLevel || 'Niveau non renseigné' }} · {{ profile.experienceYears || 0 }} ans</p>
            <p>{{ profile.skills }}</p>
            <span class="badge text-bg-light border">{{ profile.cvFileName || 'CV non importé' }}</span>
            <div class="mt-3"><a class="btn btn-sm btn-outline-primary" [routerLink]="['/candidate-profiles', profile.id]">Détails</a></div>
          </div>
        </div>
      } @empty {
        <div class="col-12"><div class="empty-state">Aucun profil candidat.</div></div>
      }
    </div>
  `
})
export class CandidateProfileListComponent implements OnInit {
  profiles: CandidateProfile[] = [];
  constructor(private readonly service: CandidateProfileService) {}
  ngOnInit(): void { this.service.findAll().subscribe((profiles) => this.profiles = profiles); }
}
