import { Routes } from '@angular/router';
import { Alunos } from './alunos/alunos';
import { AlunoNenhumSelecionado } from './aluno-nenhum-selecionado/aluno-nenhum-selecionado';
import { AlunoForm } from './aluno-form/aluno-form';
import { AlunoDetalhe } from './aluno-detalhe/aluno-detalhe';

// Rotas filhas da aula, penduradas em /rotas-filhas/aula.
export const ROTAS_FILHAS_ROUTES: Routes = [
  { path: '', redirectTo: 'alunos', pathMatch: 'full' },
  {
    // Alunos mostra a lista e tem o próprio <router-outlet />: os componentes
    // de "children" são renderizados DENTRO dele, ao lado da lista.
    path: 'alunos',
    component: Alunos,
    children: [
      { path: '', component: AlunoNenhumSelecionado },
      // 'novo' antes de ':id', senão ':id' casaria com o texto "novo".
      { path: 'novo', component: AlunoForm },
      { path: ':id', component: AlunoDetalhe },
      { path: ':id/editar', component: AlunoForm },
    ],
  },
];
