import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContadorService {
  // Campo estático: compartilhado pela classe, conta quantas instâncias já foram
  // criadas. Serve só para numerar cada instância e deixar o escopo visível.
  private static totalInstancias = 0;

  readonly instancia = ++ContadorService.totalInstancias;

  private readonly contagem = signal(0);
  readonly valor = this.contagem.asReadonly();

  incrementar() {
    this.contagem.update((valor) => valor + 1);
  }
}
