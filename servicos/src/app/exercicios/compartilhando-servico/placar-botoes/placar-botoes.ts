import { Component, inject } from '@angular/core';
import { PlacarService } from '../placar-service';

// Este componente já está pronto: ele grava no PlacarService.
@Component({
  selector: 'app-ex-placar-botoes',
  imports: [],
  templateUrl: './placar-botoes.html',
  styleUrl: './placar-botoes.css',
})
export class PlacarBotoes {
  protected placar = inject(PlacarService);
}
