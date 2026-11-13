// entrypoints/popup/app.routes.ts
import { Routes } from '@angular/router';
import { LayoutPage } from './pages/LayoutPage/layoutPage.component';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [

  { path: '', component: LayoutPage, children:[ 
    { path: '', pathMatch: 'full', redirectTo: 'login' },
    {
      path: 'login',
      loadComponent: () => import('./pages/LoginPage/loginPage.component').then(m => m.LoginPage),
      canActivate: [AuthGuard],
      data: { requiresAuth: false },
    },
    {
      path: 'registration',
      loadComponent: () => import('./pages/RegistrationPage/registrationPage.component').then(m => m.RegistrationPage),
            canActivate: [AuthGuard],
      data: { requiresAuth: false },
    },
    {
      path: 'user',
      loadComponent: () => import('./pages/UserPage/userPage.component').then(m => m.UserPage),
      canActivate: [AuthGuard],
      data: { requiresAuth: true },
    },
    {
      path: 'mentor',
      loadComponent: () => import('./pages/MentorPage/mentorPage.component').then(m => m.MentorPage),
      canActivate: [AuthGuard],
      data: { requiresAuth: true },
    },
  ]},
  { path:'**', redirectTo: 'login'
    
  }
];