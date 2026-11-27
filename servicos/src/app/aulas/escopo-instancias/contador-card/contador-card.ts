import { Component, inject, input } from '@angular/core';
import { ContadorService } from '../contador-service';

// Sem "providers": o inject() sobe a árvore de injetores até o root e recebe o
// singleton — todos os cards deste tipo compartilham a mesma instância.
@Component({
  selector: 'app-contador-card',
  imports: [],
  templateUrl: './contador-card.html',
  styleUrl: './contador-card.css',
})
export class ContadorCard {
  titulo = input.required<string>();

  protected contador = inject(ContadorService);
}
