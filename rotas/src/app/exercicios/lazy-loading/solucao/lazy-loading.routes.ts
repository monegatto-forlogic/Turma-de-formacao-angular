import { Routes } from '@angular/router';
import { InicioExercicio } from '../inicio-exercicio/inicio-exercicio';

// Sem import estático de Relatorios: ele só é alcançado pelo import() dinâmico
// abaixo, então o build gera um chunk separado para ele.
// Para testar, troque LAZY_LOADING_EXERCICIO_ROUTES por este array em app.routes.ts.
export const LAZY_LOADING_SOLUCAO_ROUTES: Routes = [
  { path: '', component: InicioExercicio },
  {
    path: 'relatorios',
    loadComponent: () => import('../relatorios/relatorios').then((m) => m.Relatorios),
    title: 'Relatórios — Lazy loading',
  },
];
