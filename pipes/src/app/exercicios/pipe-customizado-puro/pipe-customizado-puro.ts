import { Component } from '@angular/core';
import { CpfPipe } from './cpf-pipe';

@Component({
  selector: 'app-ex-pipe-customizado-puro',
  imports: [CpfPipe],
  templateUrl: './pipe-customizado-puro.html',
  styleUrl: './pipe-customizado-puro.css',
})
export class PipeCustomizadoPuro {
  cpf = '12345678900';
}
