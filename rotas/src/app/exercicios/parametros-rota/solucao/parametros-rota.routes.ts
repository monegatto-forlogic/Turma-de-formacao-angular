import { Routes } from '@angular/router';
import { ProdutosLista } from '../produtos-lista/produtos-lista';
import { ProdutoDetalheSolucao } from './produto-detalhe';

// Mesmas rotas do exercício, apontando para o detalhe da solução. Para testar,
// troque PARAMETROS_ROTA_EXERCICIO_ROUTES por este array em app.routes.ts.
export const PARAMETROS_ROTA_SOLUCAO_ROUTES: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutosLista },
  { path: 'produtos/:id', component: ProdutoDetalheSolucao },
];
