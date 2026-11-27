import { Component } from '@angular/core';
import { PlacarBotoes } from '../placar-botoes/placar-botoes';
import { PlacarPainelSolucao } from './placar-painel';

@Component({
  selector: 'app-ex-compartilhando-servico-solucao',
  imports: [PlacarBotoes, PlacarPainelSolucao],
  templateUrl: './compartilhando-servico.html',
  styleUrl: './compartilhando-servico.css',
})
export class CompartilhandoServicoSolucao {}
