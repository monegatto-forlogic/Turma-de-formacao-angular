import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, switchMap, tap } from 'rxjs/operators';
import { Curso } from '../../../shared/models/curso';
import { CursosApi } from '../../../shared/services/cursos-api';

@Component({
  selector: 'app-ex-busca-reativa-solucao',
  imports: [ReactiveFormsModule],
  templateUrl: './busca-reativa.html',
  styleUrl: './busca-reativa.css',
})
export class BuscaReativaSolucao {
  private readonly cursosApi = inject(CursosApi);

  campoBusca = new FormControl('', { nonNullable: true });
  requisicoes = signal(0);
  erro = signal(false);

  resultados = toSignal(
    this.campoBusca.valueChanges.pipe(
      map((valor) => valor.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.erro.set(false)),
      switchMap((termo) => {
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
