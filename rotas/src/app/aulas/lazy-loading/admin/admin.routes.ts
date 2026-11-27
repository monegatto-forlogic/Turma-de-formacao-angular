import { Routes } from '@angular/router';
import { AdminPainel } from './admin-painel/admin-painel';
import { AdminUsuarios } from './admin-usuarios/admin-usuarios';

// Conjunto de rotas carregado sob demanda via loadChildren. Os imports
// estáticos acima são normais: como ESTE arquivo só é alcançado por import()
// dinâmico, AdminPainel e AdminUsuarios vão juntos para o mesmo chunk lazy.
// (No curso original: AdminModule + AdminRoutingModule com forChild().)
export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminPainel, title: 'Admin (lazy) — Lazy loading' },
  { path: 'usuarios', component: AdminUsuarios, title: 'Usuários (lazy) — Lazy loading' },
];
