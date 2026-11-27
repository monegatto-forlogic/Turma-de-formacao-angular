import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Aluno } from '../../shared/models/aluno';
import { Alertas } from '../../shared/services/alertas';
import { AlunosApi } from './alunos-api';

@Component({
  selector: 'app-ex-http-get',
  imports: [AsyncPipe],
  templateUrl: './http-get.html',
  styleUrl: './http-get.css',
})
export class HttpGet {
  private readonly alunosApi = inject(AlunosApi);
  private readonly alertas = inject(Alertas);

  erro = signal(false);

  alunos$: Observable<Aluno[]> = this.carregarAlunos();

  atualizar(): void {
    this.alunos$ = this.carregarAlunos();
  }

  private carregarAlunos(): Observable<Aluno[]> {
    this.erro.set(false);

    // TODO: adicione um .pipe(catchError(...)) que registre o erro no console,
    // marque this.erro como true, mostre this.alertas.erro('...') e devolva EMPTY.
    // Sem isso, com o backend parado, o erro "estoura" no console e a tela
    // fica presa em "Carregando alunos…".
    return this.alunosApi.listar();
  }
}
