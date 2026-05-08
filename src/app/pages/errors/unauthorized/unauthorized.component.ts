import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterModule],
  template: `<div class="content-card p-5 text-center"><h1>Accès non autorisé</h1><p class="text-muted">Votre rôle ne permet pas d'accéder à cette page.</p><a routerLink="/dashboard" class="btn btn-primary">Dashboard</a></div>`
})
export class UnauthorizedComponent {}
