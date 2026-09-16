import { Component, signal } from '@angular/core';

interface Produto {
  nome: string;
  estoque: number;
}

@Component({
  selector: 'app-ex-ngif-solucao',
  imports: [],
  templateUrl: './ngif.html',
  styleUrl: './ngif.css',
})
export class NgifSolucao {
  produto = signal<Produto>({ nome: 'Teclado mecânico', estoque: 0 });
  mostrarDetalhes = signal(false);

  toggleDetalhes() {
    this.mostrarDetalhes.update((valor) => !valor);
  }
}
