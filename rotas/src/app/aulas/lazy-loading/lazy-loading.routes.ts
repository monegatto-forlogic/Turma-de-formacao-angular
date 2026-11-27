import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';

// Rotas filhas da aula, penduradas em /lazy-loading/aula.
export const LAZY_LOADING_ROUTES: Routes = [
  // Carregamento normal ("eager"): Inicio é importado lá em cima, então vai
  // junto no bundle principal da aplicação.
  { path: '', component: Inicio },

  // loadComponent: um ÚNICO componente standalone carregado sob demanda.
  // O import() dinâmico faz o build gerar um arquivo (chunk) separado, que o
  // navegador só baixa na primeira vez que a rota é ativada.
  {
    path: 'sobre',
    loadComponent: () => import('./sobre/sobre').then((m) => m.Sobre),
    title: 'Sobre (lazy) — Lazy loading',
  },

  // loadChildren: um CONJUNTO de rotas (um arquivo *.routes.ts) carregado sob
  // demanda — o equivalente moderno ao "módulo de feature" do curso original.
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
];
