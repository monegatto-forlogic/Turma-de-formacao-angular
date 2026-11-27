import { Component, inject, signal } from '@angular/core';
import { EnviarValor } from './enviar-valor';
import { Poc } from './componentes/poc';
import { PocUnsub } from './componentes/poc-unsub';
import { PocAsync } from './componentes/poc-async';
import { PocTakeUntil } from './componentes/poc-take-until';
import { PocTake } from './componentes/poc-take';
import { PocTakeUntilDestroyed } from './componentes/poc-take-until-destroyed';
import { PocToSignal } from './componentes/poc-to-signal';

@Component({
  selector: 'app-unsubscribe',
  imports: [Poc, PocUnsub, PocAsync, PocTakeUntil, PocTake, PocTakeUntilDestroyed, PocToSignal],
  templateUrl: './unsubscribe.html',
  styleUrl: './unsubscribe.css',
})
export class Unsubscribe {
  private readonly enviarValor = inject(EnviarValor);

  mostrarComponentes = signal(true);

  emitirValor(valor: string): void {
    this.enviarValor.emitirValor(valor);
  }

  alternarComponentes(): void {
    this.mostrarComponentes.update((mostrar) => !mostrar);
  }
}
