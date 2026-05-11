import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'components',
        loadChildren: () =>
          import('./features/components/components.routes').then(m => m.COMPONENTS_ROUTES)
      },
      {
        path: 'icons',
        loadChildren: () =>
          import('./features/icons/icons.routes').then(m => m.ICONS_ROUTES)
      },
      {
        path: 'requests',
        loadChildren: () =>
          import('./features/requests/requests.routes').then(m => m.REQUESTS_ROUTES)
      },
      {
        path: 'documentation',
        loadChildren: () =>
          import('./features/documentation/documentation.routes').then(m => m.DOCUMENTATION_ROUTES)
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./features/settings/settings.routes').then(m => m.SETTINGS_ROUTES)
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users.routes').then(m => m.USERS_ROUTES)
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
