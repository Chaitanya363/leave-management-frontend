import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  role: string | null = null;

  constructor(public auth: AuthService) {
    this.role = this.auth.getUserRole();
  }

  logout() {
    this.auth.logout();
  }
}