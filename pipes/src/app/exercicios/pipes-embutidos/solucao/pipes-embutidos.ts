import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, PercentPipe, TitleCasePipe } from '@angular/common';

interface Produto {
  nome: string;
  preco: number;
  desconto: number;
  disponivelDesde: Date;
}

@Component({
  selector: 'app-ex-pipes-embutidos-solucao',
  imports: [CurrencyPipe, DatePipe, PercentPipe, TitleCasePipe],
  templateUrl: './pipes-embutidos.html',
  styleUrl: './pipes-embutidos.css',
})
export class PipesEmbutidosSolucao {
  produto: Produto = {
    nome: 'monitor ultrawide',
    preco: 1899.9,
    desconto: 0.15,
    disponivelDesde: new Date(2026, 2, 1),
  };

  get precoComDesconto(): number {
    return this.produto.preco * (1 - this.produto.desconto);
  }
}
