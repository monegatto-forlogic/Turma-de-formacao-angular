import { Component, signal } from '@angular/core';
import { FundoAmarelo } from './fundo-amarelo';
import { Highlight } from './highlight';
import { HighlightMouse } from './highlight-mouse';
import { NgElse } from './ng-else';

@Component({
  selector: 'app-diretivas-customizadas',
  imports: [FundoAmarelo, Highlight, HighlightMouse, NgElse],
  templateUrl: './diretivas-customizadas.html',
  styleUrl: './diretivas-customizadas.css',
})
export class DiretivasCustomizadas {
  mostrarCursos = signal(false);

  onMostrarCursos() {
    this.mostrarCursos.update((valor) => !valor);
  }
}
