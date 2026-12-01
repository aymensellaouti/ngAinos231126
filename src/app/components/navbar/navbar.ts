import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth/service/auth.service';
import { APP_ROUTES } from '../../config/routes.config';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  authService = inject(AuthService);
  router = inject(Router)
  logout() {
    this.authService.logout();
    this.router.navigate([APP_ROUTES.login])
  }
}
