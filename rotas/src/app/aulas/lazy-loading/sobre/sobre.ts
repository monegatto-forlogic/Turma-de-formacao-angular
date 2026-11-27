import { Component } from '@angular/core';

// Ninguém importa este arquivo de forma estática: ele só é alcançado pelo
// import() dinâmico de lazy-loading.routes.ts, por isso vira um chunk próprio.
@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.html',
  styleUrl: './sobre.css',
})
export class Sobre {
  protected readonly carregadoEm = new Date().toLocaleTimeString('pt-BR');
}
