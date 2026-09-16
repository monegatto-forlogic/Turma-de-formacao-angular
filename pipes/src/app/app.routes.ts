import { Routes } from '@angular/router';
import { PipesEmbutidosPagina } from './paginas/pipes-embutidos-pagina/pipes-embutidos-pagina';
import { PipeCustomizadoPuroPagina } from './paginas/pipe-customizado-puro-pagina/pipe-customizado-puro-pagina';
import { PipeCustomizadoImpuroPagina } from './paginas/pipe-customizado-impuro-pagina/pipe-customizado-impuro-pagina';
import { PipeAsyncPagina } from './paginas/pipe-async-pagina/pipe-async-pagina';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'pipes-embutidos', titulo: 'Pipes embutidos' },
  { path: 'pipe-customizado-puro', titulo: 'Pipe customizado puro' },
  { path: 'pipe-customizado-impuro', titulo: 'Pipe customizado impuro' },
  { path: 'pipe-async', titulo: 'Pipe async' },
];

export const routes: Routes = [
  { path: '', redirectTo: 'pipes-embutidos', pathMatch: 'full' },
  { path: 'pipes-embutidos', component: PipesEmbutidosPagina, title: 'Pipes embutidos — Pipes' },
  {
    path: 'pipe-customizado-puro',
    component: PipeCustomizadoPuroPagina,
    title: 'Pipe customizado puro — Pipes',
  },
  {
    path: 'pipe-customizado-impuro',
    component: PipeCustomizadoImpuroPagina,
    title: 'Pipe customizado impuro — Pipes',
  },
  { path: 'pipe-async', component: PipeAsyncPagina, title: 'Pipe async — Pipes' },
];
