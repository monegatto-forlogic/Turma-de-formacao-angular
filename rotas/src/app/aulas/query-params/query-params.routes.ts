import { Routes } from '@angular/router';
import { CursosPaginados } from './cursos-paginados/cursos-paginados';

// Rotas filhas da aula, penduradas em /query-params/aula.
// Query params (?pagina=2&ordem=desc) NÃO aparecem na configuração da rota:
// qualquer rota aceita query params, e o componente decide quais ler.
export const QUERY_PARAMS_ROUTES: Routes = [
  { path: '', redirectTo: 'cursos', pathMatch: 'full' },
  { path: 'cursos', component: CursosPaginados },
];
