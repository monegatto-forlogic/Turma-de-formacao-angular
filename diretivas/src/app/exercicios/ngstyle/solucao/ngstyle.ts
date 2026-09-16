import { Component, signal } from '@angular/core';
import { NgStyle } from '@angular/common';

type Severidade = 'info' | 'aviso' | 'erro';

@Component({
  selector: 'app-ex-ngstyle-solucao',
  imports: [NgStyle],
  templateUrl: './ngstyle.html',
  styleUrl: './ngstyle.css',
})
export class NgstyleSolucao {
  severidade = signal<Severidade>('info');

  cores: Record<Severidade, string> = {
    info: '#2196f3',
    aviso: '#ff9800',
    erro: '#f44336',
  };

  mudar(severidade: Severidade) {
    this.severidade.set(severidade);
  }
}
