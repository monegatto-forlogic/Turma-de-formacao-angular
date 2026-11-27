import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarrinhoService, Produto } from '../carrinho-service';

@Component({
  selector: 'app-ex-carrinho-card-solucao',
  imports: [CurrencyPipe],
  templateUrl: './carrinho-card.html',
  styleUrl: './carrinho-card.css',
  // Cada card cria a sua própria instância, que tem prioridade sobre a do root.
  providers: [CarrinhoService],
})
export class CarrinhoCardSolucao {
  cliente = input.required<string>();

  protected carrinho = inject(CarrinhoService);

  protected produtos: Produto[] = [
    { nome: 'Caderno', preco: 25 },
    { nome: 'Caneta', preco: 4.5 },
    { nome: 'Mochila', preco: 120 },
  ];
}
