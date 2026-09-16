import { Component, signal } from '@angular/core';

type Severidade = 'info' | 'aviso' | 'erro';

@Component({
  selector: 'app-ex-ngstyle',
  // TODO: importe NgStyle de '@angular/common' e adicione aqui
  imports: [],
  templateUrl: './ngstyle.html',
  styleUrl: './ngstyle.css',
})
export class Ngstyle {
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
