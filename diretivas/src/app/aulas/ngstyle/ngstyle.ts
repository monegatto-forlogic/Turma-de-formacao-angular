import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-ngstyle',
  imports: [FormsModule, NgStyle],
  templateUrl: './ngstyle.html',
  styleUrl: './ngstyle.css',
})
export class Ngstyle {
  ativo = signal(false);
  tamanhoFonte = 10;

  mudarAtivo() {
    this.ativo.update((valor) => !valor);
  }
}
