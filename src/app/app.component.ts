import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { AuthService } from './core/services/auth.service';
import { inject } from '@angular/core';
import { routeAnimations } from './core/animations/route.animations';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RouterOutlet,NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [routeAnimations]
})
export class AppComponent {
  title = 'leave-management-ui';
    private auth = inject(AuthService);

  get isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  prepareRoute(outlet: any) {
  return outlet?.activatedRouteData?.['animation'];
}
}
