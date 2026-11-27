import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cursos } from './cursos/cursos';
import { Login } from './login/login';
import { NaoEncontrada } from './nao-encontrada/nao-encontrada';

// Rotas filhas da aula, penduradas em /configurando-rotas/aula (ver app.routes.ts).
// No curso original isto era um array passado para RouterModule.forRoot(appRoutes)
// dentro de um AppRoutingModule; hoje é só um array exportado.
export const CONFIGURANDO_ROTAS_ROUTES: Routes = [
  // '' (vazio) redireciona para 'home'. pathMatch: 'full' é obrigatório em
  // redirects de path vazio — senão '' casaria com o início de qualquer URL.
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  // title: o Router atualiza o título da aba do navegador ao ativar a rota.
  { path: 'home', component: Home, title: 'Home — Configurando rotas' },
  { path: 'cursos', component: Cursos, title: 'Cursos — Configurando rotas' },
  { path: 'login', component: Login, title: 'Login — Configurando rotas' },
  // Rota curinga: casa com qualquer coisa. Precisa ser a ÚLTIMA do array,
  // porque o Router testa as rotas na ordem e para na primeira que casar.
  { path: '**', component: NaoEncontrada, title: 'Não encontrada — Configurando rotas' },
];
