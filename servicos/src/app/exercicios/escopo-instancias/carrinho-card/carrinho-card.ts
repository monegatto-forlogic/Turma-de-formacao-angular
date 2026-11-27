import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CarrinhoService, Produto } from '../carrinho-service';

@Component({
  selector: 'app-ex-carrinho-card',
  imports: [CurrencyPipe],
  templateUrl: './carrinho-card.html',
  styleUrl: './carrinho-card.css',
  // TODO: dê a cada card a sua própria instância do CarrinhoService.
})
export class CarrinhoCard {
  cliente = input.required<string>();

  protected carrinho = inject(CarrinhoService);

  protected produtos: Produto[] = [
    { nome: 'Caderno', preco: 25 },
    { nome: 'Caneta', preco: 4.5 },
    { nome: 'Mochila', preco: 120 },
  ];
}
