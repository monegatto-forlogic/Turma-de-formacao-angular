import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs/operators';
import { PocBase } from '../poc-base/poc-base';
import { EnviarValor } from '../enviar-valor';

/**
 * Angular 16+: takeUntilDestroyed() encerra a inscrição quando o componente é
 * destruído — sem Subject e sem ngOnDestroy. Sem argumentos, só pode ser
 * chamado em contexto de injeção (construtor ou inicializador de campo);
 * fora dele, passe um DestroyRef: takeUntilDestroyed(this.destroyRef).
 */
@Component({
  selector: 'app-poc-take-until-destroyed',
  imports: [PocBase],
  templateUrl: './poc-take-until-destroyed.html',
  styleUrl: './poc-take-until-destroyed.css',
})
export class PocTakeUntilDestroyed {
  private readonly enviarValor = inject(EnviarValor);

  nome = 'Com takeUntilDestroyed()';
  valor = signal('');

  constructor() {
    this.enviarValor
      .obterValor()
      .pipe(
        tap((v) => console.log(this.nome, v)),
        takeUntilDestroyed(),
      )
      .subscribe((novoValor) => this.valor.set(novoValor));

    // DestroyRef.onDestroy substitui o ngOnDestroy só para o log.
    inject(DestroyRef).onDestroy(() => console.log(`${this.nome} foi destruído`));
  }
}
