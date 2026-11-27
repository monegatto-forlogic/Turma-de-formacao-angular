import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/** Sem unsubscribe: a inscrição sobrevive à destruição do componente (vazamento). */
@Component({
  selector: 'app-poc',
  imports: [PocBase],
  templateUrl: './poc.html',
  styleUrl: './poc.css',
})
export class Poc implements OnInit, OnDestroy {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Sem unsubscribe';
  valor = signal('');

  ngOnInit(): void {
    this.enviarValor
      .obterValor()
      .pipe(tap((v) => console.log(this.nome, v)))
      .subscribe((novoValor) => this.valor.set(novoValor));
  }

  ngOnDestroy(): void {
    console.log(`${this.nome} foi destruído`);
  }
}
