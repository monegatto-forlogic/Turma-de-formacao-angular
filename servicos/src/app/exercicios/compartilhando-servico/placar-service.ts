import { Injectable, computed, signal } from '@angular/core';

export type Time = 'A' | 'B';

@Injectable({
  providedIn: 'root',
})
export class PlacarService {
  private readonly pontosTimeA = signal(0);
  private readonly pontosTimeB = signal(0);

  readonly timeA = this.pontosTimeA.asReadonly();
  readonly timeB = this.pontosTimeB.asReadonly();

  readonly lider = computed(() => {
    const a = this.pontosTimeA();
    const b = this.pontosTimeB();
    if (a === b) {
      return 'Empate';
    }
    return a > b ? 'Time A na frente' : 'Time B na frente';
  });

  marcar(time: Time) {
    const pontos = time === 'A' ? this.pontosTimeA : this.pontosTimeB;
    pontos.update((valor) => valor + 1);
  }

  zerar() {
    this.pontosTimeA.set(0);
    this.pontosTimeB.set(0);
  }
}
