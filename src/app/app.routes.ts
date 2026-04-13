import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/user/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'trains',
    canActivate: [authGuard],
    loadComponent: () => import('./features/user/train-list/train-list.component').then(m => m.TrainListComponent)
  },
  {
    path: 'search',
    canActivate: [authGuard],
    loadComponent: () => import('./features/user/search-trains/search-trains.component').then(m => m.SearchTrainsComponent)
  },
  {
    path: 'my-bookings',
    canActivate: [authGuard],
    loadComponent: () => import('./features/user/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/trains',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/admin/manage-trains/manage-trains.component').then(m => m.ManageTrainsComponent)
  },
  {
    path: 'admin/bookings',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/admin/view-bookings/view-bookings.component').then(m => m.ViewBookingsComponent)
  },
  { path: '**', redirectTo: 'login' }
];