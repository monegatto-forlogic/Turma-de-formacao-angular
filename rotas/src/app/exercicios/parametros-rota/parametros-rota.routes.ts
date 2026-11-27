import { Routes } from '@angular/router';
import { ProdutosLista } from './produtos-lista/produtos-lista';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';

// Rotas filhas do exercício, penduradas em /parametros-rota/exercicio.
// Estas já estão prontas: o que falta está em produto-detalhe.ts.
export const PARAMETROS_ROTA_EXERCICIO_ROUTES: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: ProdutosLista },
  { path: 'produtos/:id', component: ProdutoDetalhe },
];
