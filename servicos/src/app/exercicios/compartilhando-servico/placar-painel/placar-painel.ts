import { Component, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-ex-placar-painel',
  imports: [],
  templateUrl: './placar-painel.html',
  styleUrl: './placar-painel.css',
})
export class PlacarPainel {
  // TODO 1: injete o PlacarService (de '../placar-service') com inject().

  // TODO 2: troque estes signals locais pelos do serviço (timeA, timeB e lider).
  // Enquanto forem locais, o painel nunca muda, por mais que a mesa marque pontos.
  timeA: Signal<number> = signal(0);
  timeB: Signal<number> = signal(0);
  lider: Signal<string> = signal('Empate');
}
