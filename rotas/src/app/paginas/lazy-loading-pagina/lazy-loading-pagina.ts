import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-lazy-loading-pagina',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './lazy-loading-pagina.html',
  styleUrl: './lazy-loading-pagina.css',
})
export class LazyLoadingPagina {}
