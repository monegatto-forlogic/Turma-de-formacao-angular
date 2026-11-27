import { Component, DestroyRef, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/**
 * Angular 16+: toSignal() se inscreve uma vez e cancela a inscrição
 * automaticamente quando o componente é destruído — o equivalente do async
 * pipe, só que na classe e devolvendo um signal.
 */
@Component({
  selector: 'app-poc-to-signal',
  imports: [PocBase],
  templateUrl: './poc-to-signal.html',
  styleUrl: './poc-to-signal.css',
})
export class PocToSignal {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com toSignal()';

  valor = toSignal(
    this.enviarValor.obterValor().pipe(tap((v) => console.log(this.nome, v))),
    { initialValue: '' },
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => console.log(`${this.nome} foi destruído`));
  }
}
