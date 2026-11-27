import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { EMPTY, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Aluno } from '../../../shared/models/aluno';
import { Alertas } from '../../../shared/services/alertas';
import { AlunosApiSolucao } from './alunos-api';

@Component({
  selector: 'app-ex-http-get-solucao',
  imports: [AsyncPipe],
  templateUrl: './http-get.html',
  styleUrl: './http-get.css',
})
export class HttpGetSolucao {
  private readonly alunosApi = inject(AlunosApiSolucao);
  private readonly alertas = inject(Alertas);

  erro = signal(false);

  alunos$: Observable<Aluno[]> = this.carregarAlunos();

  atualizar(): void {
    this.alunos$ = this.carregarAlunos();
  }

  private carregarAlunos(): Observable<Aluno[]> {
    this.erro.set(false);

    return this.alunosApi.listar().pipe(
      catchError((erro: unknown) => {
        console.error(erro);
        this.erro.set(true);
        this.alertas.erro('Erro ao carregar alunos. Tente novamente mais tarde.');
        return EMPTY;
      }),
    );
  }
}
