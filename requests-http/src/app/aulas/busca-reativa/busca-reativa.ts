import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Observable, Subject, merge, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs/operators';

interface BibliotecaCdnjs {
  name: string;
  latest?: string;
  version?: string;
  description?: string;
  homepage?: string;
}

interface RespostaCdnjs {
  results: BibliotecaCdnjs[];
  total: number;
}

@Component({
  selector: 'app-busca-reativa',
  imports: [ReactiveFormsModule],
  templateUrl: './busca-reativa.html',
  styleUrl: './busca-reativa.css',
})
export class BuscaReativa {
  private readonly http = inject(HttpClient);

  private readonly URL_BUSCA = 'https://api.cdnjs.com/libraries';
  private readonly CAMPOS = 'name,description,version,homepage';
  readonly LIMITE_EXIBIDO = 20;

  campoBusca = new FormControl('', { nonNullable: true });
  erro = signal(false);

  /** Cliques no botão "Pesquisar" (busca imediata, sem esperar o debounce). */
  private readonly pesquisasManuais$ = new Subject<string>();

  private readonly termosDigitados$ = this.campoBusca.valueChanges.pipe(
    map((valor) => valor.trim()),
    filter((valor) => valor.length > 1),
    debounceTime(200),
    distinctUntilChanged(),
  );

  resposta = toSignal(
    merge(this.termosDigitados$, this.pesquisasManuais$).pipe(
      tap((termo) => console.log('Buscando', termo)),
      // switchMap cancela a requisição anterior se um novo termo chegar antes da resposta.
      switchMap((termo) => this.buscar(termo)),
    ),
    { initialValue: null },
  );

  total = computed(() => this.resposta()?.total ?? 0);
  resultados = computed(() => this.resposta()?.results.slice(0, this.LIMITE_EXIBIDO) ?? []);

  pesquisar(): void {
    const termo = this.campoBusca.value.trim();
    if (termo) {
      this.pesquisasManuais$.next(termo);
    }
  }

  private buscar(termo: string): Observable<RespostaCdnjs> {
    this.erro.set(false);

    const params = new HttpParams().set('search', termo).set('fields', this.CAMPOS);

    return this.http.get<RespostaCdnjs>(this.URL_BUSCA, { params }).pipe(
      // catchError DENTRO do switchMap: um erro encerra só esta busca, e não o
      // fluxo inteiro de valueChanges (que pararia de responder à digitação).
      catchError((erro: unknown) => {
        console.error(erro);
        this.erro.set(true);
        return of<RespostaCdnjs>({ results: [], total: 0 });
      }),
    );
  }
}
