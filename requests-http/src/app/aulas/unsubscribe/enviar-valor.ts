import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

/** Port do EnviarValorService do curso original: um Subject que nunca completa. */
@Injectable({
  providedIn: 'root',
})
export class EnviarValor {
  private readonly emissor$ = new Subject<string>();

  emitirValor(valor: string): void {
    this.emissor$.next(valor);
  }

  obterValor(): Observable<string> {
    return this.emissor$.asObservable();
  }
}
