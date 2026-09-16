import { Component } from '@angular/core';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  JsonPipe,
  LowerCasePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';

interface Livro {
  titulo: string;
  preco: number;
  publicadoEm: Date;
}

@Component({
  selector: 'app-pipes-embutidos',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DecimalPipe,
    DatePipe,
    JsonPipe,
  ],
  templateUrl: './pipes-embutidos.html',
  styleUrl: './pipes-embutidos.css',
})
export class PipesEmbutidos {
  livro: Livro = {
    titulo: 'aprendendo angular com loiane',
    preco: 79.9,
    publicadoEm: new Date(2026, 0, 15),
  };
}
