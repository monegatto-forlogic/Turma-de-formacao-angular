import { Component, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-ex-servico-di',
  imports: [],
  templateUrl: './servico-di.html',
  styleUrl: './servico-di.css',
})
export class ServicoDi {
  // TODO 1: injete o TarefasService (de './tarefas-service') com inject().

  // TODO 2: troque este signal local pela lista do serviço: this.tarefasService.listar()
  tarefas: Signal<string[]> = signal<string[]>([]);

  adicionar(titulo: string) {
    // TODO 3: delegue para o serviço: this.tarefasService.adicionar(titulo)
    console.log(`adicionar("${titulo}") ainda não está ligado ao TarefasService`);
  }
}
