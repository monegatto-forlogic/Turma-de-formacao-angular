import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Component({
  selector: 'app-pipe-async',
  imports: [AsyncPipe],
  templateUrl: './pipe-async.html',
  styleUrl: './pipe-async.css',
})
export class PipeAsync {
  cursoPromise: Promise<string> = new Promise((resolve) => {
    setTimeout(() => resolve('Angular 20'), 1500);
  });

  // shareReplay garante uma única inscrição no interval, compartilhada entre
  // o "async pipe" (aula) e o toSignal() (bônus) — assim os dois mostram
  // sempre o mesmo valor, em vez de dois relógios independentes.
  private segundosCompartilhado$ = interval(1000).pipe(
    map((valor) => valor + 1),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  segundos$ = this.segundosCompartilhado$;

  segundosSignal = toSignal(this.segundosCompartilhado$, { initialValue: 0 });
}
