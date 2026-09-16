import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';

interface Tarefa {
  descricao: string;
  concluida: boolean;
}

@Component({
  selector: 'app-ex-ngclass-solucao',
  imports: [NgClass],
  templateUrl: './ngclass.html',
  styleUrl: './ngclass.css',
})
export class NgclassSolucao {
  tarefas = signal<Tarefa[]>([
    { descricao: 'Assistir aula de diretivas', concluida: true },
    { descricao: 'Fazer o exercício de ngClass', concluida: false },
  ]);

  toggle(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;
    this.tarefas.update((lista) => [...lista]);
  }
}
