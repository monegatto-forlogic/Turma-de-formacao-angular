import { Routes } from '@angular/router';
import { Produtos } from '../produtos/produtos';
import { Contato } from '../contato/contato';
import { NaoEncontrada } from '../nao-encontrada/nao-encontrada';

export const CONFIGURANDO_ROTAS_SOLUCAO_ROUTES: Routes = [
  { path: '', redirectTo: 'produtos', pathMatch: 'full' },
  { path: 'produtos', component: Produtos, title: 'Produtos — Exercício' },
  { path: 'contato', component: Contato, title: 'Contato — Exercício' },
  { path: '**', component: NaoEncontrada, title: 'Não encontrada — Exercício' },
];
