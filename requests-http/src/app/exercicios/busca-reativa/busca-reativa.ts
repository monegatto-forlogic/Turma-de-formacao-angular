import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { catchError, map, mergeMap, tap } from 'rxjs/operators';
import { Curso } from '../../shared/models/curso';
import { CursosApi } from '../../shared/services/cursos-api';

@Component({
  selector: 'app-ex-busca-reativa',
  imports: [ReactiveFormsModule],
  templateUrl: './busca-reativa.html',
  styleUrl: './busca-reativa.css',
})
export class BuscaReativa {
  private readonly cursosApi = inject(CursosApi);

  campoBusca = new FormControl('', { nonNullable: true });
  requisicoes = signal(0);
  erro = signal(false);

  resultados = toSignal(
    this.campoBusca.valueChanges.pipe(
      map((valor) => valor.trim()),
      // TODO: adicione debounceTime(300) e distinctUntilChanged() aqui, para
      // não disparar uma requisição a cada tecla nem repetir o mesmo termo.
      tap(() => this.erro.set(false)),
      // TODO: troque mergeMap por switchMap, para descartar a resposta de uma
      // busca antiga quando um termo novo chegar.
      mergeMap((termo) => {
        this.requisicoes.update((n) => n + 1);
        return this.cursosApi.buscarPorNome(termo).pipe(
          catchError(() => {
            this.erro.set(true);
            return of<Curso[]>([]);
          }),
        );
      }),
    ),
    { initialValue: [] as Curso[] },
  );
}
