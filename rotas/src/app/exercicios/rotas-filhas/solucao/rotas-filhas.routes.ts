import { Routes } from '@angular/router';
import { Departamentos } from '../departamentos/departamentos';
import { DepartamentoNenhumSelecionado } from '../departamento-nenhum-selecionado/departamento-nenhum-selecionado';
import { RotaFilhaNaoEncontrada } from '../rota-filha-nao-encontrada/rota-filha-nao-encontrada';
import { FuncionariosDepartamento } from '../funcionarios-departamento/funcionarios-departamento';

// Para testar, troque ROTAS_FILHAS_EXERCICIO_ROUTES por este array em app.routes.ts.
export const ROTAS_FILHAS_SOLUCAO_ROUTES: Routes = [
  { path: '', redirectTo: 'departamentos', pathMatch: 'full' },
  {
    path: 'departamentos',
    component: Departamentos,
    children: [
      { path: '', component: DepartamentoNenhumSelecionado },
      { path: ':id', component: FuncionariosDepartamento },
      { path: '**', component: RotaFilhaNaoEncontrada },
    ],
  },
];
