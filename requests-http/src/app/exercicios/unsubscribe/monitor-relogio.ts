import { Injectable, signal } from '@angular/core';

/**
 * Conta quantas inscrições do relógio estão ativas e quantos "tiques" já
 * aconteceram. Como é um serviço root, os números sobrevivem à destruição do
 * componente — e tornam o vazamento visível na tela.
 */
@Injectable({
  providedIn: 'root',
})
export class MonitorRelogio {
  private readonly ativas = signal(0);
  private readonly tiques = signal(0);

  readonly assinaturasAtivas = this.ativas.asReadonly();
  readonly totalTiques = this.tiques.asReadonly();

  assinaturaIniciada(): void {
    this.ativas.update((n) => n + 1);
  }

  assinaturaEncerrada(): void {
    this.ativas.update((n) => n - 1);
  }

  registrarTique(): void {
    this.tiques.update((n) => n + 1);
  }
}
