import { Routes } from '@angular/router';
// Os componentes já existem e estão importados para você:
import { Produtos } from './produtos/produtos';
import { Contato } from './contato/contato';
import { NaoEncontrada } from './nao-encontrada/nao-encontrada';

// Rotas filhas do exercício, penduradas em /configurando-rotas/exercicio.
// Enquanto o array estiver vazio, os links do exercício caem na rota '**' do
// app inteiro (a página "Página não encontrada" que substitui tudo).
export const CONFIGURANDO_ROTAS_EXERCICIO_ROUTES: Routes = [
  // TODO 1: rota 'produtos' → Produtos, com title 'Produtos — Exercício'.
  // TODO 2: rota 'contato' → Contato, com title 'Contato — Exercício'.
  // TODO 3: redirecione '' para 'produtos' (lembre do pathMatch: 'full').
  // TODO 4: rota '**' → NaoEncontrada (sempre a última do array!).
];
