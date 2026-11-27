import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-rotas-filhas-pagina',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './rotas-filhas-pagina.html',
  styleUrl: './rotas-filhas-pagina.css',
})
export class RotasFilhasPagina {}
