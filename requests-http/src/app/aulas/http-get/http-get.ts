import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { EMPTY, Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Curso } from '../../shared/models/curso';
import { Alertas } from '../../shared/services/alertas';
import { CursosApi } from '../../shared/services/cursos-api';

@Component({
  selector: 'app-http-get',
  imports: [AsyncPipe],
  templateUrl: './http-get.html',
  styleUrl: './http-get.css',
})
export class HttpGet {
  private readonly cursosApi = inject(CursosApi);
  private readonly alertas = inject(Alertas);

  erro = signal(false);

  // Como no curso original: o Observable fica num campo e o template se
  // inscreve com o async pipe (que também cancela a inscrição sozinho).
  cursos$: Observable<Curso[]> = this.carregarCursos();

  atualizar(): void {
    // Um novo Observable = uma nova requisição quando o async pipe se inscrever.
    this.cursos$ = this.carregarCursos();
  }

  private carregarCursos(): Observable<Curso[]> {
    this.erro.set(false);

    return this.cursosApi.listar().pipe(
      catchError((erro: unknown) => {
        console.error(erro);
        this.erro.set(true);
        this.alertas.erro('Erro ao carregar cursos. Tente novamente mais tarde.');
        // EMPTY completa sem emitir: o async pipe continua null e o template
        // decide o que mostrar a partir do signal "erro".
        return EMPTY;
      }),
    );
  }
}
