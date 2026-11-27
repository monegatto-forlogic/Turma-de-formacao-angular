import { Component, inject, signal } from '@angular/core';
import { interval } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { MonitorRelogio } from './monitor-relogio';

@Component({
  selector: 'app-ex-relogio',
  imports: [],
  templateUrl: './relogio.html',
  styleUrl: './relogio.css',
})
export class Relogio {
  private readonly monitor = inject(MonitorRelogio);

  hora = signal(this.horaAtual());

  constructor() {
    this.monitor.assinaturaIniciada();

    interval(1000)
      .pipe(
        // TODO: adicione takeUntilDestroyed() aqui (importe de
        // '@angular/core/rxjs-interop'). Sem ele, o interval continua rodando
        // depois que o componente é destruído.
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
