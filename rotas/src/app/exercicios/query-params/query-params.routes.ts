import { Routes } from '@angular/router';
import { ProdutosFiltrados } from './produtos-filtrados/produtos-filtrados';

// Rotas filhas do exercício, penduradas em /query-params/exercicio.
// Estas já estão prontas: o que falta está em produtos-filtrados.ts.
export const QUERY_PARAMS_EXERCICIO_ROUTES: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutosFiltrados },
];
