import { Component, signal } from '@angular/core';
import { ContadorChamadasPipe } from './contador-chamadas-pipe';

@Component({
  selector: 'app-ex-pipe-customizado-impuro',
  imports: [ContadorChamadasPipe],
  templateUrl: './pipe-customizado-impuro.html',
  styleUrl: './pipe-customizado-impuro.css',
})
export class PipeCustomizadoImpuro {
  contador = signal(0);

  incrementar() {
    this.contador.update((valor) => valor + 1);
  }
}
