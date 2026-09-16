import { Component } from '@angular/core';

interface Tarefa {
  desc: string;
  responsavel?: {
    usuario?: {
      nome: string;
    } | null;
  } | null;
}

@Component({
  selector: 'app-operador-elvis',
  imports: [],
  templateUrl: './operador-elvis.html',
  styleUrl: './operador-elvis.css',
})
export class OperadorElvis {
  tarefa: Tarefa = {
    desc: 'Descrição da tarefa',
    responsavel: {
      usuario: null,
    },
  };
}
