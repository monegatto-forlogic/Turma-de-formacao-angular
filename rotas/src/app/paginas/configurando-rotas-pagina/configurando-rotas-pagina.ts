import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// A aula e o exercício deste módulo precisam das próprias rotas filhas, então
// a página não os renderiza lado a lado: cada um é uma rota filha ('aula' e
// 'exercicio', ver app.routes.ts), exibida no <router-outlet /> abaixo das abas.
@Component({
  selector: 'app-configurando-rotas-pagina',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './configurando-rotas-pagina.html',
  styleUrl: './configurando-rotas-pagina.css',
})
export class ConfigurandoRotasPagina {}
