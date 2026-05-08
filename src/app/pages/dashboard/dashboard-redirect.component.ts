import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard-redirect',
  standalone: true,
  template: `<div class="text-center p-5"><span class="spinner-border"></span></div>`
})
export class DashboardRedirectComponent implements OnInit {
  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  ngOnInit(): void {
    const role = this.auth.getCurrentUser()?.role;
    this.router.navigate([role === 'ADMIN' ? '/admin/dashboard' : role === 'RECRUTEUR' ? '/recruiter/dashboard' : role === 'CANDIDAT' ? '/candidate/dashboard' : '/public-job-offers']);
  }
}
