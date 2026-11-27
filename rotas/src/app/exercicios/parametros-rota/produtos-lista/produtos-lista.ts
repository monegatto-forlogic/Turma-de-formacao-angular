import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutosService } from '../produtos-service';

@Component({
  selector: 'app-ex-produtos-lista',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './produtos-lista.html',
  styleUrl: './produtos-lista.css',
})
export class ProdutosLista {
  protected readonly produtos = inject(ProdutosService).getProdutos();
}
