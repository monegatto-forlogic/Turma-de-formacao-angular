import { Component } from '@angular/core';
import { CpfPipeSolucao } from './cpf-pipe';

@Component({
  selector: 'app-ex-pipe-customizado-puro-solucao',
  imports: [CpfPipeSolucao],
  templateUrl: './pipe-customizado-puro.html',
  styleUrl: './pipe-customizado-puro.css',
})
export class PipeCustomizadoPuroSolucao {
  cpf = '12345678900';
}
