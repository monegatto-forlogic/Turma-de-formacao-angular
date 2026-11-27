import { Component, inject } from '@angular/core';
import { TarefasService } from '../tarefas-service';

@Component({
  selector: 'app-ex-servico-di-solucao',
  imports: [],
  templateUrl: './servico-di.html',
  styleUrl: './servico-di.css',
})
export class ServicoDiSolucao {
  private tarefasService = inject(TarefasService);

  tarefas = this.tarefasService.listar();

  adicionar(titulo: string) {
    this.tarefasService.adicionar(titulo);
  }
}
