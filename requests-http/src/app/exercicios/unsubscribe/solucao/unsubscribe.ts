import { Component, inject, signal } from '@angular/core';
import { MonitorRelogio } from '../monitor-relogio';
import { RelogioSolucao } from './relogio';

@Component({
  selector: 'app-ex-unsubscribe-solucao',
  imports: [RelogioSolucao],
  templateUrl: './unsubscribe.html',
  styleUrl: './unsubscribe.css',
})
export class UnsubscribeSolucao {
  protected readonly monitor = inject(MonitorRelogio);

  mostrarRelogio = signal(true);

  alternarRelogio(): void {
    this.mostrarRelogio.update((mostrar) => !mostrar);
  }
}
