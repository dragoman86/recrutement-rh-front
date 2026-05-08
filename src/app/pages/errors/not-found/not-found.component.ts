import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule],
  template: `<div class="content-card p-5 text-center"><h1>Page introuvable</h1><p class="text-muted">La page demandée n'existe pas.</p><a routerLink="/dashboard" class="btn btn-primary">Retour</a></div>`
})
export class NotFoundComponent {}
