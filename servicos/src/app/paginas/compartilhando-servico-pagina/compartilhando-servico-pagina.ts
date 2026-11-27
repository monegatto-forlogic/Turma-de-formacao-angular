import { Component } from '@angular/core';
import { CompartilhandoServico } from '../../aulas/compartilhando-servico/compartilhando-servico';
import { CompartilhandoServico as CompartilhandoServicoExercicio } from '../../exercicios/compartilhando-servico/compartilhando-servico';

@Component({
  selector: 'app-compartilhando-servico-pagina',
  imports: [CompartilhandoServico, CompartilhandoServicoExercicio],
  templateUrl: './compartilhando-servico-pagina.html',
  styleUrl: './compartilhando-servico-pagina.css',
})
export class CompartilhandoServicoPagina {}
