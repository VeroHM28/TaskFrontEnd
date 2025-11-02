import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/login-component/login-component';
import { RegisterComponent } from './pages/register-component/register-component';
import { TasksComponent } from './pages/tasks-component/tasks-component';


export const routes: Routes = [
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'tasks',
        loadComponent: () => import('./pages/tasks-component/tasks-component').then(m => m.TasksComponent),
        canActivate: [AuthGuard]
    },
    { path: '**', component: LoginComponent }
];

