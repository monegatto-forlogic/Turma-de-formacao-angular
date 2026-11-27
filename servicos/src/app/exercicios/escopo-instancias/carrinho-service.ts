import { Injectable, computed, signal } from '@angular/core';

export interface Produto {
  nome: string;
  preco: number;
}

// Fica no root para que o exercício incompleto compile e rode — o problema é
// justamente que, assim, todos os carrinhos recebem a mesma instância.
@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  private readonly listaItens = signal<Produto[]>([]);

  readonly itens = this.listaItens.asReadonly();
  readonly total = computed(() =>
    this.listaItens().reduce((soma, produto) => soma + produto.preco, 0),
  );

  adicionar(produto: Produto) {
    this.listaItens.update((itens) => [...itens, produto]);
  }

  esvaziar() {
    this.listaItens.set([]);
  }
}
