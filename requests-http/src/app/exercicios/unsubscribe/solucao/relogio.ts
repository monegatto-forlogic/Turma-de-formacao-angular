import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { MonitorRelogio } from '../monitor-relogio';

@Component({
  selector: 'app-ex-relogio-solucao',
  imports: [],
  templateUrl: './relogio.html',
  styleUrl: './relogio.css',
})
export class RelogioSolucao {
  private readonly monitor = inject(MonitorRelogio);

  hora = signal(this.horaAtual());

  constructor() {
    this.monitor.assinaturaIniciada();

    interval(1000)
      .pipe(
        takeUntilDestroyed(),
        finalize(() => this.monitor.assinaturaEncerrada()),
      )
      .subscribe(() => {
        this.hora.set(this.horaAtual());
        this.monitor.registrarTique();
        console.log('[relógio] tique', this.hora());
      });
  }

  private horaAtual(): string {
    return new Date().toLocaleTimeString('pt-BR');
  }
}
