import { Component, signal } from '@angular/core';

type StatusPedido = 'pendente' | 'enviado' | 'entregue';

@Component({
  selector: 'app-ex-ngswitch-solucao',
  imports: [],
  templateUrl: './ngswitch.html',
  styleUrl: './ngswitch.css',
})
export class NgswitchSolucao {
  status = signal<StatusPedido>('pendente');

  avancar() {
    const proximo: Record<StatusPedido, StatusPedido> = {
      pendente: 'enviado',
      enviado: 'entregue',
      entregue: 'entregue',
    };
    this.status.update((atual) => proximo[atual]);
  }
}
