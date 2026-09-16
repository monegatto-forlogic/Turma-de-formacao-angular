import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ngswitch',
  imports: [],
  templateUrl: './ngswitch.html',
  styleUrl: './ngswitch.css',
})
export class Ngswitch {
  aba = signal('home');

  selecionar(nome: string) {
    this.aba.set(nome);
  }
}
