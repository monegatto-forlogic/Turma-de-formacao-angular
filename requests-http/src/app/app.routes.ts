import { Routes } from '@angular/router';
import { HttpGetPagina } from './paginas/http-get-pagina/http-get-pagina';
import { HttpCrudPagina } from './paginas/http-crud-pagina/http-crud-pagina';
import { CrudGenericoPagina } from './paginas/crud-generico-pagina/crud-generico-pagina';
import { UnsubscribePagina } from './paginas/unsubscribe-pagina/unsubscribe-pagina';
import { UploadDownloadPagina } from './paginas/upload-download-pagina/upload-download-pagina';
import { BuscaReativaPagina } from './paginas/busca-reativa-pagina/busca-reativa-pagina';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'http-get', titulo: 'GET e tratamento de erros' },
  { path: 'http-crud', titulo: 'POST, PUT e DELETE' },
  { path: 'crud-generico', titulo: 'Serviço CRUD genérico' },
  { path: 'unsubscribe', titulo: 'Desinscrição de Observables' },
  { path: 'upload-download', titulo: 'Upload com progresso e download' },
  { path: 'busca-reativa', titulo: 'Busca reativa' },
];

export const routes: Routes = [
  { path: '', redirectTo: 'http-get', pathMatch: 'full' },
  { path: 'http-get', component: HttpGetPagina, title: 'GET e tratamento de erros — HTTP' },
  { path: 'http-crud', component: HttpCrudPagina, title: 'POST, PUT e DELETE — HTTP' },
  { path: 'crud-generico', component: CrudGenericoPagina, title: 'Serviço CRUD genérico — HTTP' },
  {
    path: 'unsubscribe',
    component: UnsubscribePagina,
    title: 'Desinscrição de Observables — HTTP',
  },
  {
    path: 'upload-download',
    component: UploadDownloadPagina,
    title: 'Upload com progresso e download — HTTP',
  },
  { path: 'busca-reativa', component: BuscaReativaPagina, title: 'Busca reativa — HTTP' },
];
