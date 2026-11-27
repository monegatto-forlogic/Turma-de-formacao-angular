import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil, tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/** takeUntil(Subject): o Subject emite no ngOnDestroy e encerra a inscrição. */
@Component({
  selector: 'app-poc-take-until',
  imports: [PocBase],
  templateUrl: './poc-take-until.html',
  styleUrl: './poc-take-until.css',
})
export class PocTakeUntil implements OnInit, OnDestroy {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com takeUntil';
  valor = signal('');

  private readonly destruido$ = new Subject<void>();

  ngOnInit(): void {
    this.enviarValor
      .obterValor()
      .pipe(
        tap((v) => console.log(this.nome, v)),
        takeUntil(this.destruido$),
      )
      .subscribe((novoValor) => this.valor.set(novoValor));
  }

  ngOnDestroy(): void {
    this.destruido$.next();
    this.destruido$.complete();
    console.log(`${this.nome} foi destruído`);
  }
}
