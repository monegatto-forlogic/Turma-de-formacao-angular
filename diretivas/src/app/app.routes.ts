import { Routes } from '@angular/router';
import { NgifPagina } from './paginas/ngif-pagina/ngif-pagina';
import { NgforPagina } from './paginas/ngfor-pagina/ngfor-pagina';
import { NgswitchPagina } from './paginas/ngswitch-pagina/ngswitch-pagina';
import { NgclassPagina } from './paginas/ngclass-pagina/ngclass-pagina';
import { NgstylePagina } from './paginas/ngstyle-pagina/ngstyle-pagina';
import { OperadorElvisPagina } from './paginas/operador-elvis-pagina/operador-elvis-pagina';
import { NgContentPagina } from './paginas/ng-content-pagina/ng-content-pagina';
import { DiretivasCustomizadasPagina } from './paginas/diretivas-customizadas-pagina/diretivas-customizadas-pagina';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'ngif', titulo: '*ngIf → @if/@else' },
  { path: 'ngfor', titulo: '*ngFor → @for' },
  { path: 'ngswitch', titulo: 'ngSwitch → @switch' },
  { path: 'ngclass', titulo: '[class] / [ngClass]' },
  { path: 'ngstyle', titulo: '[style] / [ngStyle]' },
  { path: 'operador-elvis', titulo: 'Operador elvis (?.)' },
  { path: 'ng-content', titulo: 'ng-content' },
  { path: 'diretivas-customizadas', titulo: 'Diretivas customizadas' },
];

export const routes: Routes = [
  { path: '', redirectTo: 'ngif', pathMatch: 'full' },
  { path: 'ngif', component: NgifPagina, title: 'ngIf — Diretivas' },
  { path: 'ngfor', component: NgforPagina, title: 'ngFor — Diretivas' },
  { path: 'ngswitch', component: NgswitchPagina, title: 'ngSwitch — Diretivas' },
  { path: 'ngclass', component: NgclassPagina, title: 'ngClass — Diretivas' },
  { path: 'ngstyle', component: NgstylePagina, title: 'ngStyle — Diretivas' },
  { path: 'operador-elvis', component: OperadorElvisPagina, title: 'Operador elvis — Diretivas' },
  { path: 'ng-content', component: NgContentPagina, title: 'ng-content — Diretivas' },
  {
    path: 'diretivas-customizadas',
    component: DiretivasCustomizadasPagina,
    title: 'Diretivas customizadas — Diretivas',
  },
];
