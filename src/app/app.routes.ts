import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { DashboardRedirectComponent } from './pages/dashboard/dashboard-redirect.component';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard/admin-dashboard.component';
import { RecruiterDashboardComponent } from './pages/dashboard/recruiter-dashboard/recruiter-dashboard.component';
import { CandidateDashboardComponent } from './pages/dashboard/candidate-dashboard/candidate-dashboard.component';
import { UserListComponent } from './pages/users/user-list/user-list.component';
import { UserFormComponent } from './pages/users/user-form/user-form.component';
import { UserDetailsComponent } from './pages/users/user-details/user-details.component';
import { JobOfferListComponent } from './pages/job-offers/job-offer-list/job-offer-list.component';
import { JobOfferFormComponent } from './pages/job-offers/job-offer-form/job-offer-form.component';
import { JobOfferDetailsComponent } from './pages/job-offers/job-offer-details/job-offer-details.component';
import { PublicJobOffersComponent } from './pages/job-offers/public-job-offers/public-job-offers.component';
import { CandidateProfileListComponent } from './pages/candidate-profiles/candidate-profile-list/candidate-profile-list.component';
import { CandidateProfileFormComponent } from './pages/candidate-profiles/candidate-profile-form/candidate-profile-form.component';
import { CandidateProfileDetailsComponent } from './pages/candidate-profiles/candidate-profile-details/candidate-profile-details.component';
import { ApplicationListComponent } from './pages/applications/application-list/application-list.component';
import { ApplicationDetailsComponent } from './pages/applications/application-details/application-details.component';
import { MyApplicationsComponent } from './pages/applications/my-applications/my-applications.component';
import { ChatbotPageComponent } from './pages/chatbot/chatbot-page/chatbot-page.component';
import { UnauthorizedComponent } from './pages/errors/unauthorized/unauthorized.component';
import { NotFoundComponent } from './pages/errors/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'public-job-offers' },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'public-job-offers', component: PublicJobOffersComponent },
      { path: 'dashboard', component: DashboardRedirectComponent, canActivate: [authGuard] },
      { path: 'admin/dashboard', component: AdminDashboardComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'recruiter/dashboard', component: RecruiterDashboardComponent, canActivate: [roleGuard], data: { roles: ['RECRUTEUR'] } },
      { path: 'candidate/dashboard', component: CandidateDashboardComponent, canActivate: [roleGuard], data: { roles: ['CANDIDAT'] } },
      { path: 'users', component: UserListComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'users/new', component: UserFormComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'users/:id', component: UserDetailsComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'users/:id/edit', component: UserFormComponent, canActivate: [roleGuard], data: { roles: ['ADMIN'] } },
      { path: 'job-offers', component: JobOfferListComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'RECRUTEUR'] } },
      { path: 'job-offers/new', component: JobOfferFormComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'RECRUTEUR'] } },
      { path: 'job-offers/:id', component: JobOfferDetailsComponent, canActivate: [authGuard] },
      { path: 'job-offers/:id/edit', component: JobOfferFormComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'RECRUTEUR'] } },
      { path: 'candidate-profiles', component: CandidateProfileListComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'RECRUTEUR'] } },
      { path: 'candidate-profiles/new', component: CandidateProfileFormComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'CANDIDAT'] } },
      { path: 'candidate-profiles/:id', component: CandidateProfileDetailsComponent, canActivate: [authGuard] },
      { path: 'candidate-profiles/:id/edit', component: CandidateProfileFormComponent, canActivate: [authGuard] },
      { path: 'applications', component: ApplicationListComponent, canActivate: [roleGuard], data: { roles: ['ADMIN', 'RECRUTEUR'] } },
      { path: 'applications/:id', component: ApplicationDetailsComponent, canActivate: [authGuard] },
      { path: 'my-applications', component: MyApplicationsComponent, canActivate: [roleGuard], data: { roles: ['CANDIDAT'] } },
      { path: 'chatbot', component: ChatbotPageComponent, canActivate: [authGuard] },
      { path: 'unauthorized', component: UnauthorizedComponent },
      { path: '**', component: NotFoundComponent }
    ]
  }
];
