import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CandidateProfile } from '../../../core/models/candidate-profile.model';
import { CandidateProfileService } from '../../../core/services/candidate-profile.service';

@Component({
  selector: 'app-candidate-profile-details',
  standalone: true,
  imports: [RouterModule],
  template: `
    @if (profile) {
      <div class="content-card p-4">
        <h1 class="h4">{{ profile.candidateName || ('Utilisateur #' + profile.userId) }}</h1>
        <p class="text-muted">{{ profile.educationLevel || '-' }} · {{ profile.experienceYears || 0 }} ans</p>
        <h2 class="h6">Compétences</h2><p>{{ profile.skills }}</p>
        <h2 class="h6">CV</h2><p>{{ profile.cvFileName || 'Aucun CV importé' }}</p>
        <div class="mb-3">
          <label class="form-label">Importer CV PDF/DOCX</label>
          <input class="form-control" type="file" accept=".pdf,.docx" (change)="selectFile($event)">
        </div>
        <button class="btn btn-primary me-2" [disabled]="!selectedFile" (click)="upload()">Uploader CV</button>
        <a class="btn btn-outline-secondary" routerLink="/candidate-profiles">Retour</a>
      </div>
    }
  `
})
export class CandidateProfileDetailsComponent implements OnInit {
  profile?: CandidateProfile;
  selectedFile?: File;
  constructor(private readonly route: ActivatedRoute, private readonly service: CandidateProfileService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.service.findById(Number(this.route.snapshot.paramMap.get('id'))).subscribe((profile) => this.profile = profile); }
  selectFile(event: Event): void { this.selectedFile = (event.target as HTMLInputElement).files?.[0]; }
  upload(): void { if (this.profile && this.selectedFile) this.service.uploadCv(this.profile.id, this.selectedFile).subscribe(() => this.load()); }
}
