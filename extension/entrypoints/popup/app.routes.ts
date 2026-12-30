// entrypoints/popup/app.routes.ts
import { Routes } from '@angular/router';
import { LayoutPage } from './pages/LayoutPage/layoutPage.component';
import { AuthGuard } from './services/Auth/auth.guard';
import { MentorLayoutPage } from './pages/Mentor/MentorLayoutPage/mentorLayoutPage.component';

export const routes: Routes = [

  { 
    path: '', component: LayoutPage,
    canActivate: [AuthGuard],
    data: { role: 'guest' },
    children:[ 
                { path: '', pathMatch: 'full', redirectTo: 'login' },
                {
                  path: 'login',
                  loadComponent: () => import('./pages/LoginPage/loginPage.component').then(m => m.LoginPage),
                },
                {
                  path: 'registration',
                  loadComponent: () => import('./pages/RegistrationPage/registrationPage.component').then(m => m.RegistrationPage),
                },
    ]},
  { 
    path: 'mentor', component: MentorLayoutPage, 
    children:[    
              {
                  path: '', 
                  canActivate: [AuthGuard],
                  data: { role: 'mentor' },
                  loadComponent: () => import('./pages/Mentor/MentorPage/mentorPage.component').then(m => m.MentorPage),

                },
                {
                  path: 'student_profile/:id', 
                  canActivate: [AuthGuard],
                  data: { role: 'mentor' },
                  loadComponent: () => import('./pages/Mentor/StudentProfilePage/studentProfilePage.component').then(m => m.StudentProfilePage),
                }
  ]},
  { 
    path: 'student', component: MentorLayoutPage, 
    children:[    

                {
                  path: '',
                  loadComponent: () => import('./pages/UserPage/userPage.component').then(m => m.UserPage),
                  canActivate: [AuthGuard],
                  data: { role: 'student' },
                }
  ]},
  { path:'**', redirectTo: 'login'
    
  }
];