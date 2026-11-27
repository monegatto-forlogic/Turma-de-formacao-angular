import { Routes } from '@angular/router';
import { CursosLista } from './cursos-lista/cursos-lista';
import { CursoDetalhe } from './curso-detalhe/curso-detalhe';
import { CursoNaoEncontrado } from './curso-nao-encontrado/curso-nao-encontrado';

// Rotas filhas da aula, penduradas em /parametros-rota/aula (ver app.routes.ts).
export const PARAMETROS_ROTA_ROUTES: Routes = [
  { path: '', redirectTo: 'cursos', pathMatch: 'full' },
  { path: 'cursos', component: CursosLista },
  // 'cursos/nao-encontrado' vem ANTES de 'cursos/:id': senão ':id' casaria
  // com o texto "nao-encontrado" (a ordem das rotas importa).
  { path: 'cursos/nao-encontrado', component: CursoNaoEncontrado },
  // ':id' é um parâmetro de rota — casa com qualquer segmento (1, 2, abc...).
  { path: 'cursos/:id', component: CursoDetalhe },
];
