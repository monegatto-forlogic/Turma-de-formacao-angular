import { Routes } from '@angular/router';
import { InicioExercicio } from './inicio-exercicio/inicio-exercicio';
// TODO 2: depois de trocar para loadComponent, APAGUE este import estático —
// enquanto ele existir, Relatorios continua indo para o bundle principal.
import { Relatorios } from './relatorios/relatorios';

// Rotas filhas do exercício, penduradas em /lazy-loading/exercicio.
export const LAZY_LOADING_EXERCICIO_ROUTES: Routes = [
  { path: '', component: InicioExercicio },
  // TODO 1: troque "component: Relatorios" por
  // loadComponent: () => import('./relatorios/relatorios').then((m) => m.Relatorios)
  { path: 'relatorios', component: Relatorios, title: 'Relatórios — Lazy loading' },
];
