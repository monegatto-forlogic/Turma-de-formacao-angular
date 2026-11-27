import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-ex-rota-filha-nao-encontrada',
  templateUrl: './rota-filha-nao-encontrada.html',
  styleUrl: './rota-filha-nao-encontrada.css',
})
export class RotaFilhaNaoEncontrada {
  // Segmentos da URL que a rota '**' "engoliu" (ex.: "1"). Observable em vez
  // de snapshot porque o componente é reaproveitado entre "1", "2", "3"...
  protected readonly caminho = toSignal(
    inject(ActivatedRoute).url.pipe(map((segmentos) => segmentos.join('/'))),
    { initialValue: '' },
  );
}
