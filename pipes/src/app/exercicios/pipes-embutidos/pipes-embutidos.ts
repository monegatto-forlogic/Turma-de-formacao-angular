import { Component } from '@angular/core';

interface Produto {
  nome: string;
  preco: number;
  desconto: number;
  disponivelDesde: Date;
}

@Component({
  selector: 'app-ex-pipes-embutidos',
  // TODO: importe CurrencyPipe, DatePipe, PercentPipe e TitleCasePipe de '@angular/common'
  imports: [],
  templateUrl: './pipes-embutidos.html',
  styleUrl: './pipes-embutidos.css',
})
export class PipesEmbutidos {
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
