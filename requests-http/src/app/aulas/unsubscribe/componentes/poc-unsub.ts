import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/** Guarda as Subscriptions e chama unsubscribe() no ngOnDestroy. */
@Component({
  selector: 'app-poc-unsub',
  imports: [PocBase],
  templateUrl: './poc-unsub.html',
  styleUrl: './poc-unsub.css',
})
export class PocUnsub implements OnInit, OnDestroy {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com unsubscribe';
  valor = signal('');

  private inscricoes: Subscription[] = [];

  ngOnInit(): void {
    this.inscricoes.push(
      this.enviarValor
        .obterValor()
        .pipe(tap((v) => console.log(this.nome, v)))
        .subscribe((novoValor) => this.valor.set(novoValor)),
    );
  }

  ngOnDestroy(): void {
    this.inscricoes.forEach((inscricao) => inscricao.unsubscribe());
    console.log(`${this.nome} foi destruído`);
  }
}
