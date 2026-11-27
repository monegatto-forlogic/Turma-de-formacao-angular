import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { take, tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/** take(1): recebe só o primeiro valor e a inscrição se encerra sozinha. */
@Component({
  selector: 'app-poc-take',
  imports: [PocBase],
  templateUrl: './poc-take.html',
  styleUrl: './poc-take.css',
})
export class PocTake implements OnInit, OnDestroy {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com take(1)';
  valor = signal('');

  ngOnInit(): void {
    this.enviarValor
      .obterValor()
      .pipe(
        tap((v) => console.log(this.nome, v)),
        take(1),
      )
      .subscribe((novoValor) => this.valor.set(novoValor));
  }

  ngOnDestroy(): void {
    console.log(`${this.nome} foi destruído`);
  }
}
