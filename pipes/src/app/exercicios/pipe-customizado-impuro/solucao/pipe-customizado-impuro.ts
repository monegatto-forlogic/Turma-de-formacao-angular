import { Component, signal } from '@angular/core';
import { ContadorChamadasPipeSolucao } from './contador-chamadas-pipe';

@Component({
  selector: 'app-ex-pipe-customizado-impuro-solucao',
  imports: [ContadorChamadasPipeSolucao],
  templateUrl: './pipe-customizado-impuro.html',
  styleUrl: './pipe-customizado-impuro.css',
})
export class PipeCustomizadoImpuroSolucao {
  contador = signal(0);

  incrementar() {
    this.contador.update((valor) => valor + 1);
  }
}
