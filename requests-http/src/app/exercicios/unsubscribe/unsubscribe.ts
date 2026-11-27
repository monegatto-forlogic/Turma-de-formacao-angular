import { Component, inject, signal } from '@angular/core';
import { MonitorRelogio } from './monitor-relogio';
import { Relogio } from './relogio';

@Component({
  selector: 'app-ex-unsubscribe',
  imports: [Relogio],
  templateUrl: './unsubscribe.html',
  styleUrl: './unsubscribe.css',
})
export class Unsubscribe {
  protected readonly monitor = inject(MonitorRelogio);

  mostrarRelogio = signal(true);

  alternarRelogio(): void {
    this.mostrarRelogio.update((mostrar) => !mostrar);
  }
}
