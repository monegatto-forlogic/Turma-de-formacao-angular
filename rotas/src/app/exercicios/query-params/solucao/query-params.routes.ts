import { Routes } from '@angular/router';
import { ProdutosFiltradosSolucao } from './produtos-filtrados';

// Para testar, troque QUERY_PARAMS_EXERCICIO_ROUTES por este array em app.routes.ts.
export const QUERY_PARAMS_SOLUCAO_ROUTES: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutosFiltradosSolucao },
];
