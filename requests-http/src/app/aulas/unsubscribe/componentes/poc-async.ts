import { Component, OnDestroy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/** O async pipe se inscreve e cancela a inscrição sozinho. */
@Component({
  selector: 'app-poc-async',
  imports: [PocBase, AsyncPipe],
  templateUrl: './poc-async.html',
  styleUrl: './poc-async.css',
})
export class PocAsync implements OnDestroy {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com async pipe';

  valor$: Observable<string> = this.enviarValor
    .obterValor()
    .pipe(tap((v) => console.log(this.nome, v)));

  ngOnDestroy(): void {
    console.log(`${this.nome} foi destruído`);
  }
}
