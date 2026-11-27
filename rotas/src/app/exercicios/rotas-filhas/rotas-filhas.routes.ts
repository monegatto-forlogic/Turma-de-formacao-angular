import { Routes } from '@angular/router';
import { Departamentos } from './departamentos/departamentos';
import { DepartamentoNenhumSelecionado } from './departamento-nenhum-selecionado/departamento-nenhum-selecionado';
import { RotaFilhaNaoEncontrada } from './rota-filha-nao-encontrada/rota-filha-nao-encontrada';
// Já importado para você (é o componente da rota filha que falta):
import { FuncionariosDepartamento } from './funcionarios-departamento/funcionarios-departamento';

// Rotas filhas do exercício, penduradas em /rotas-filhas/exercicio.
export const ROTAS_FILHAS_EXERCICIO_ROUTES: Routes = [
  { path: '', redirectTo: 'departamentos', pathMatch: 'full' },
  {
    path: 'departamentos',
    component: Departamentos,
    children: [
      { path: '', component: DepartamentoNenhumSelecionado },
      // TODO: adicione aqui a rota filha ':id' → FuncionariosDepartamento.
      // Ela precisa vir ANTES da rota '**' abaixo.

      // Rede de segurança: sem ela, "departamentos/1" não casaria com nenhuma
      // rota filha e a URL cairia na página 404 do app inteiro.
      { path: '**', component: RotaFilhaNaoEncontrada },
    ],
  },
];
