import { Component } from '@angular/core';
import { CarrinhoCardSolucao } from './carrinho-card';

@Component({
  selector: 'app-ex-escopo-instancias-solucao',
  imports: [CarrinhoCardSolucao],
  templateUrl: './escopo-instancias.html',
  styleUrl: './escopo-instancias.css',
})
export class EscopoInstanciasSolucao {
  clientes = ['Ana', 'Bruno', 'Carla'];
}
