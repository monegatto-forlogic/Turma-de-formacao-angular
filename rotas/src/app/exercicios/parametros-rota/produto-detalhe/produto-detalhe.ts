import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Produto } from '../produto';
import { ProdutosService } from '../produtos-service';

@Component({
  selector: 'app-ex-produto-detalhe',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalhe {
  private readonly produtosService = inject(ProdutosService);

  // TODO 1: declare o input `id` (string | undefined). Como o app usa
  // withComponentInputBinding(), o Router preenche o input com o ":id" da URL
  // automaticamente — basta o nome do input ser igual ao do parâmetro.

  // TODO 2: em vez de undefined, busque o produto pelo id com
  // this.produtosService.getProduto(...). Não esqueça de converter para número.
  protected readonly produto = computed<Produto | undefined>(() => undefined);
}
