import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: 'auth/login', component: LoginComponent,
  data: { animation: 'LoginPage' } },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: 'employee/apply',
    loadComponent: () =>
      import('./employee/apply-leave/apply-leave.component')
        .then(m => m.ApplyLeaveComponent)
  },
  {
    path: 'employee/my-leaves',
    loadComponent: () =>
      import('./employee/my-leaves/my-leaves.component')
        .then(m => m.MyLeavesComponent)
  },
  {
    path: 'manager/leaves',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./manager/manage-leaves/manage-leaves.component')
        .then(m => m.ManageLeavesComponent)
  },
  { path: '**', redirectTo: 'auth/login' }
];
