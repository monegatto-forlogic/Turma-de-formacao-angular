import { Routes } from '@angular/router';
import { PaginaNaoEncontrada } from './paginas/pagina-nao-encontrada/pagina-nao-encontrada';

import { ConfigurandoRotasPagina } from './paginas/configurando-rotas-pagina/configurando-rotas-pagina';
import { ConfigurandoRotas } from './aulas/configurando-rotas/configurando-rotas';
import { CONFIGURANDO_ROTAS_ROUTES } from './aulas/configurando-rotas/configurando-rotas.routes';
import { ConfigurandoRotas as ConfigurandoRotasExercicio } from './exercicios/configurando-rotas/configurando-rotas';
import { CONFIGURANDO_ROTAS_EXERCICIO_ROUTES } from './exercicios/configurando-rotas/configurando-rotas.routes';

import { ParametrosRotaPagina } from './paginas/parametros-rota-pagina/parametros-rota-pagina';
import { ParametrosRota } from './aulas/parametros-rota/parametros-rota';
import { PARAMETROS_ROTA_ROUTES } from './aulas/parametros-rota/parametros-rota.routes';
import { ParametrosRota as ParametrosRotaExercicio } from './exercicios/parametros-rota/parametros-rota';
import { PARAMETROS_ROTA_EXERCICIO_ROUTES } from './exercicios/parametros-rota/parametros-rota.routes';

import { QueryParamsPagina } from './paginas/query-params-pagina/query-params-pagina';
import { QueryParams } from './aulas/query-params/query-params';
import { QUERY_PARAMS_ROUTES } from './aulas/query-params/query-params.routes';
import { QueryParams as QueryParamsExercicio } from './exercicios/query-params/query-params';
import { QUERY_PARAMS_EXERCICIO_ROUTES } from './exercicios/query-params/query-params.routes';

import { RotasFilhasPagina } from './paginas/rotas-filhas-pagina/rotas-filhas-pagina';
import { RotasFilhas } from './aulas/rotas-filhas/rotas-filhas';
import { ROTAS_FILHAS_ROUTES } from './aulas/rotas-filhas/rotas-filhas.routes';
import { RotasFilhas as RotasFilhasExercicio } from './exercicios/rotas-filhas/rotas-filhas';
import { ROTAS_FILHAS_EXERCICIO_ROUTES } from './exercicios/rotas-filhas/rotas-filhas.routes';

import { LazyLoadingPagina } from './paginas/lazy-loading-pagina/lazy-loading-pagina';
import { LazyLoading } from './aulas/lazy-loading/lazy-loading';
import { LAZY_LOADING_ROUTES } from './aulas/lazy-loading/lazy-loading.routes';
import { LazyLoading as LazyLoadingExercicio } from './exercicios/lazy-loading/lazy-loading';
import { LAZY_LOADING_EXERCICIO_ROUTES } from './exercicios/lazy-loading/lazy-loading.routes';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'configurando-rotas', titulo: 'Configurando rotas' },
  { path: 'parametros-rota', titulo: 'Parâmetros de rota' },
  { path: 'query-params', titulo: 'Query params e navegação programática' },
  { path: 'rotas-filhas', titulo: 'Rotas filhas' },
  { path: 'lazy-loading', titulo: 'Lazy loading' },
];

// Cada tópico segue o mesmo formato (o próprio módulo de rotas usa rotas filhas):
//   /<topico>            → página com as abas "Aula" / "Exercício"
//   /<topico>/aula/...   → componente da aula + as rotas filhas dela
//   /<topico>/exercicio/... → componente do exercício + as rotas filhas dele
export const routes: Routes = [
  { path: '', redirectTo: 'configurando-rotas', pathMatch: 'full' },
  {
    path: 'configurando-rotas',
    component: ConfigurandoRotasPagina,
    title: 'Configurando rotas — Rotas',
    children: [
      { path: '', redirectTo: 'aula', pathMatch: 'full' },
      { path: 'aula', component: ConfigurandoRotas, children: CONFIGURANDO_ROTAS_ROUTES },
      {
        path: 'exercicio',
        component: ConfigurandoRotasExercicio,
        children: CONFIGURANDO_ROTAS_EXERCICIO_ROUTES,
      },
    ],
  },
  {
    path: 'parametros-rota',
    component: ParametrosRotaPagina,
    title: 'Parâmetros de rota — Rotas',
    children: [
      { path: '', redirectTo: 'aula', pathMatch: 'full' },
      { path: 'aula', component: ParametrosRota, children: PARAMETROS_ROTA_ROUTES },
      {
        path: 'exercicio',
        component: ParametrosRotaExercicio,
        children: PARAMETROS_ROTA_EXERCICIO_ROUTES,
      },
    ],
  },
  {
    path: 'query-params',
    component: QueryParamsPagina,
    title: 'Query params — Rotas',
    children: [
      { path: '', redirectTo: 'aula', pathMatch: 'full' },
      { path: 'aula', component: QueryParams, children: QUERY_PARAMS_ROUTES },
      { path: 'exercicio', component: QueryParamsExercicio, children: QUERY_PARAMS_EXERCICIO_ROUTES },
    ],
  },
  {
    path: 'rotas-filhas',
    component: RotasFilhasPagina,
    title: 'Rotas filhas — Rotas',
    children: [
      { path: '', redirectTo: 'aula', pathMatch: 'full' },
      { path: 'aula', component: RotasFilhas, children: ROTAS_FILHAS_ROUTES },
      { path: 'exercicio', component: RotasFilhasExercicio, children: ROTAS_FILHAS_EXERCICIO_ROUTES },
    ],
  },
  {
    path: 'lazy-loading',
    component: LazyLoadingPagina,
    title: 'Lazy loading — Rotas',
    children: [
      { path: '', redirectTo: 'aula', pathMatch: 'full' },
      { path: 'aula', component: LazyLoading, children: LAZY_LOADING_ROUTES },
      { path: 'exercicio', component: LazyLoadingExercicio, children: LAZY_LOADING_EXERCICIO_ROUTES },
    ],
  },
  // Rota curinga do app: sempre a última.
  { path: '**', component: PaginaNaoEncontrada, title: 'Página não encontrada — Rotas' },
];
