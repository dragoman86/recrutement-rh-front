import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/user.model';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const roles = (route.data['roles'] || []) as Role[];
  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }
  if (!roles.length || auth.hasAnyRole(roles)) {
    return true;
  }
  return router.createUrlTree(['/unauthorized']);
};
