import { Component, DestroyRef, inject } from '@angular/core';
import { Alertas } from '../services/alertas';

@Component({
  selector: 'app-alerta',
  templateUrl: './alerta.html',
  styleUrl: './alerta.css',
})
export class Alerta {
  protected readonly alertas = inject(Alertas);

  constructor() {
    // Ao sair da página, não deixa um alerta "pendurado" para a próxima.
    inject(DestroyRef).onDestroy(() => this.alertas.fechar());
  }
}
