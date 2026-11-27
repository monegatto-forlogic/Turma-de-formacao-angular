import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

interface LinhaRelatorio {
  mes: string;
  vendas: number;
}

// Uma tela "pesada" e pouco acessada — candidata típica a lazy loading.
@Component({
  selector: 'app-ex-relatorios',
  imports: [CurrencyPipe],
  templateUrl: './relatorios.html',
  styleUrl: './relatorios.css',
})
export class Relatorios {
  protected readonly linhas: LinhaRelatorio[] = [
    { mes: 'Janeiro', vendas: 12500 },
    { mes: 'Fevereiro', vendas: 9800 },
    { mes: 'Março', vendas: 15320 },
  ];
}
