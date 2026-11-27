import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutosService } from '../produtos-service';

@Component({
  selector: 'app-ex-produto-detalhe-solucao',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalheSolucao {
  private readonly produtosService = inject(ProdutosService);

  // Preenchido pelo Router com o ":id" da URL (withComponentInputBinding()).
  readonly id = input<string>();

  protected readonly produto = computed(() => this.produtosService.getProduto(Number(this.id())));
}
