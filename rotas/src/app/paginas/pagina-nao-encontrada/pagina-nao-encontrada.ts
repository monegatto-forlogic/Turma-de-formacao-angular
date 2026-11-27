import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

// Rota curinga ('**') do app inteiro: qualquer URL que nenhuma outra rota
// reconheça cai aqui, em vez de o Router lançar "Cannot match any routes".
@Component({
  selector: 'app-pagina-nao-encontrada',
  imports: [RouterLink],
  templateUrl: './pagina-nao-encontrada.html',
  styleUrl: './pagina-nao-encontrada.css',
})
export class PaginaNaoEncontrada {
  // Como '**' "engole" todos os segmentos, a url desta rota é o caminho inteiro.
  protected readonly url = toSignal(
    inject(ActivatedRoute).url.pipe(map((segmentos) => '/' + segmentos.join('/'))),
    { initialValue: '' },
  );
}
