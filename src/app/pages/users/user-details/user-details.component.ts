import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="content-card p-4">
      @if (user) {
        <h1 class="h4">{{ user.firstName }} {{ user.lastName }}</h1>
        <p class="text-muted">{{ user.email }}</p>
        <dl class="row">
          <dt class="col-sm-3">Téléphone</dt><dd class="col-sm-9">{{ user.phone || '-' }}</dd>
          <dt class="col-sm-3">Rôle</dt><dd class="col-sm-9"><span class="badge text-bg-primary">{{ user.role }}</span></dd>
          <dt class="col-sm-3">Statut</dt><dd class="col-sm-9">{{ user.enabled ? 'Actif' : 'Désactivé' }}</dd>
        </dl>
        <a class="btn btn-outline-secondary" routerLink="/users">Retour</a>
      }
    </div>
  `
})
export class UserDetailsComponent implements OnInit {
  user?: User;
  constructor(private readonly route: ActivatedRoute, private readonly service: UserService) {}
  ngOnInit(): void { this.service.findById(Number(this.route.snapshot.paramMap.get('id'))).subscribe((user) => this.user = user); }
}
