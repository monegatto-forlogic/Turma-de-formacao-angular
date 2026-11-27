import { Injectable } from '@angular/core';
import { Produto } from './produto';

@Injectable({
  providedIn: 'root',
})
export class ProdutosService {
  private readonly produtos: Produto[] = [
    { id: 1, nome: 'Teclado mecânico', preco: 349.9 },
    { id: 2, nome: 'Mouse sem fio', preco: 129.9 },
    { id: 3, nome: 'Monitor 27"', preco: 1499 },
  ];

  getProdutos(): Produto[] {
    return this.produtos;
  }

  getProduto(id: number): Produto | undefined {
    return this.produtos.find((produto) => produto.id === id);
  }
}
