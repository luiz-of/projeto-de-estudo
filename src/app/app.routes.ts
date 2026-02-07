import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { HomeComponent } from './components/home/home';
import { ContatoComponent } from './components/contato/contato';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard], // Protege a rota
  },
  {
    path: 'contato',
    component: ContatoComponent,
    canActivate: [authGuard], // Protege a rota
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
