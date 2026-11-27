import { Component } from '@angular/core';
import { CarrinhoCard } from './carrinho-card/carrinho-card';

@Component({
  selector: 'app-ex-escopo-instancias',
  imports: [CarrinhoCard],
  templateUrl: './escopo-instancias.html',
  styleUrl: './escopo-instancias.css',
})
export class EscopoInstancias {
  clientes = ['Ana', 'Bruno', 'Carla'];
}
