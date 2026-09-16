import { Component, signal } from '@angular/core';

interface Tarefa {
  id: number;
  descricao: string;
}

@Component({
  selector: 'app-ex-ngfor-solucao',
  imports: [],
  templateUrl: './ngfor.html',
  styleUrl: './ngfor.css',
})
export class NgforSolucao {
  tarefas = signal<Tarefa[]>([
    { id: 1, descricao: 'Estudar @for' },
    { id: 2, descricao: 'Praticar @if/@else' },
  ]);

  remover(id: number) {
    this.tarefas.update((lista) => lista.filter((tarefa) => tarefa.id !== id));
  }
}
