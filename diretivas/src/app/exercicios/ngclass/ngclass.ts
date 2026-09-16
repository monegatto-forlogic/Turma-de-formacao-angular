import { Component, signal } from '@angular/core';

interface Tarefa {
  descricao: string;
  concluida: boolean;
}

@Component({
  selector: 'app-ex-ngclass',
  // TODO: importe NgClass de '@angular/common' e adicione aqui
  imports: [],
  templateUrl: './ngclass.html',
  styleUrl: './ngclass.css',
})
export class Ngclass {
  tarefas = signal<Tarefa[]>([
    { descricao: 'Assistir aula de diretivas', concluida: true },
    { descricao: 'Fazer o exercício de ngClass', concluida: false },
  ]);

  toggle(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;
    this.tarefas.update((lista) => [...lista]);
  }
}
