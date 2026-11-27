import { Injectable, signal } from '@angular/core';

export type TipoAlerta = 'sucesso' | 'erro';

export interface MensagemAlerta {
  tipo: TipoAlerta;
  texto: string;
}

/**
 * Substitui o AlertModalService (ngx-bootstrap) do curso original: em vez de
 * abrir um modal, guarda o alerta atual em um signal que o componente
 * <app-alerta /> exibe. Alertas de sucesso somem sozinhos após 3 segundos.
 */
@Injectable({
  providedIn: 'root',
})
export class Alertas {
  private readonly alertaAtual = signal<MensagemAlerta | null>(null);
  readonly atual = this.alertaAtual.asReadonly();

  private temporizador: ReturnType<typeof setTimeout> | undefined;

  sucesso(texto: string): void {
    this.mostrar({ tipo: 'sucesso', texto }, 3000);
  }

  erro(texto: string): void {
    this.mostrar({ tipo: 'erro', texto });
  }

  fechar(): void {
    clearTimeout(this.temporizador);
    this.alertaAtual.set(null);
  }

  private mostrar(alerta: MensagemAlerta, fecharEmMs?: number): void {
    clearTimeout(this.temporizador);
    this.alertaAtual.set(alerta);

    if (fecharEmMs) {
      this.temporizador = setTimeout(() => this.alertaAtual.set(null), fecharEmMs);
    }
  }
}
