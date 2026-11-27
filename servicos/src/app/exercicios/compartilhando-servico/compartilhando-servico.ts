import { Component } from '@angular/core';
import { PlacarBotoes } from './placar-botoes/placar-botoes';
import { PlacarPainel } from './placar-painel/placar-painel';

@Component({
  selector: 'app-ex-compartilhando-servico',
  imports: [PlacarBotoes, PlacarPainel],
  templateUrl: './compartilhando-servico.html',
  styleUrl: './compartilhando-servico.css',
})
export class CompartilhandoServico {}
