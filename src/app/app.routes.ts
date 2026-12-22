import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Inscricao } from './pages/inscricao/inscricao';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'inscricao', component: Inscricao },
  { path: '**', redirectTo: '' }
];
