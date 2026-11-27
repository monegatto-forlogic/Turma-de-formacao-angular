import { Component, inject } from '@angular/core';
import { PlacarService } from '../placar-service';

@Component({
  selector: 'app-ex-placar-painel-solucao',
  imports: [],
  templateUrl: './placar-painel.html',
  styleUrl: './placar-painel.css',
})
export class PlacarPainelSolucao {
  private placar = inject(PlacarService);

  timeA = this.placar.timeA;
  timeB = this.placar.timeB;
  lider = this.placar.lider;
}
