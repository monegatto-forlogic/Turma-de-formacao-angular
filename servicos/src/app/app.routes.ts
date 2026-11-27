import { Routes } from '@angular/router';
import { ServicoDiPagina } from './paginas/servico-di-pagina/servico-di-pagina';
import { CompartilhandoServicoPagina } from './paginas/compartilhando-servico-pagina/compartilhando-servico-pagina';
import { EscopoInstanciasPagina } from './paginas/escopo-instancias-pagina/escopo-instancias-pagina';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'servico-di', titulo: 'Serviços e injeção de dependência' },
  { path: 'compartilhando-servico', titulo: 'Compartilhando um serviço' },
  { path: 'escopo-instancias', titulo: 'Escopo das instâncias' },
];

export const routes: Routes = [
  { path: '', redirectTo: 'servico-di', pathMatch: 'full' },
  {
    path: 'servico-di',
    component: ServicoDiPagina,
    title: 'Serviços e injeção de dependência — Serviços',
  },
  {
    path: 'compartilhando-servico',
    component: CompartilhandoServicoPagina,
    title: 'Compartilhando um serviço entre componentes — Serviços',
  },
  {
    path: 'escopo-instancias',
    component: EscopoInstanciasPagina,
    title: 'Escopo das instâncias (providers) — Serviços',
  },
];
