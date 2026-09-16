import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-ngclass',
  imports: [NgClass],
  templateUrl: './ngclass.html',
  styleUrl: './ngclass.css',
})
export class Ngclass {
  meuFavorito = signal(false);

  onClick() {
    this.meuFavorito.update((valor) => !valor);
  }
}
