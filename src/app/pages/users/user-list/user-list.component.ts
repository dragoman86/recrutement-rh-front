import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <div><h1 class="page-title">Utilisateurs</h1><p class="text-muted mb-0">Gestion des comptes et rôles.</p></div>
      <a class="btn btn-primary" routerLink="/users/new"><i class="bi bi-plus-lg"></i> Nouveau</a>
    </div>
    <div class="content-card p-3">
      @if (loading) { <div class="text-center p-4"><span class="spinner-border"></span></div> }
      @else if (!users.length) { <div class="empty-state">Aucun utilisateur trouvé.</div> }
      @else {
        <div class="table-responsive">
          <table class="table table-hover align-middle">
            <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th><th class="text-end">Actions</th></tr></thead>
            <tbody>
              @for (user of users; track user.id) {
                <tr>
                  <td>{{ user.firstName }} {{ user.lastName }}</td>
                  <td>{{ user.email }}</td>
                  <td><span class="badge" [class]="roleClass(user.role)">{{ user.role }}</span></td>
                  <td><span class="badge" [class]="user.enabled ? 'text-bg-success' : 'text-bg-secondary'">{{ user.enabled ? 'Actif' : 'Désactivé' }}</span></td>
                  <td class="text-end">
                    <a class="btn btn-sm btn-outline-primary me-1" [routerLink]="['/users', user.id]"><i class="bi bi-eye"></i></a>
                    <a class="btn btn-sm btn-outline-secondary me-1" [routerLink]="['/users', user.id, 'edit']"><i class="bi bi-pencil"></i></a>
                    <button class="btn btn-sm btn-outline-warning me-1" (click)="toggle(user)"><i class="bi" [class]="user.enabled ? 'bi-pause' : 'bi-play'"></i></button>
                    <button class="btn btn-sm btn-outline-danger" (click)="remove(user.id)"><i class="bi bi-trash"></i></button>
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
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = true;
  constructor(private readonly userService: UserService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.loading = true; this.userService.findAll().subscribe({ next: (users) => { this.users = users; this.loading = false; }, error: () => this.loading = false }); }
  toggle(user: User): void { (user.enabled ? this.userService.disable(user.id) : this.userService.enable(user.id)).subscribe(() => this.load()); }
  remove(id: number): void { if (confirm('Supprimer cet utilisateur ?')) this.userService.delete(id).subscribe(() => this.load()); }
  roleClass(role: string): string { return role === 'ADMIN' ? 'text-bg-danger' : role === 'RECRUTEUR' ? 'text-bg-primary' : 'text-bg-info'; }
}
