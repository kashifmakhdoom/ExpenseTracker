import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

// Function-based Auth Guard
export const authGuard = () => {
  // Inject services
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check authentication
  if (authService.isAuthenticated()) return true;

  router.navigate(['/auth/login']);
  return false;
};

/* Class-based Auth Guard (for reference)
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const token = this.authService.getToken();
    if (token) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
*/
