import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TarefasService {
  private tarefas = signal<string[]>(['Ler a aula sobre injeção de dependência']);

  /** Lista somente leitura: quem injeta o serviço não consegue dar set() nela. */
  listar(): Signal<string[]> {
    return this.tarefas.asReadonly();
  }

  adicionar(titulo: string) {
    const tituloLimpo = titulo.trim();
    if (!tituloLimpo) {
      return;
    }
    this.tarefas.update((tarefas) => [...tarefas, tituloLimpo]);
  }
}
