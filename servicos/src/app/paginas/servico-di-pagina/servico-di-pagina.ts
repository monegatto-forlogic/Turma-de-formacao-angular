import { Component } from '@angular/core';
import { ServicoDi } from '../../aulas/servico-di/servico-di';
import { ServicoDi as ServicoDiExercicio } from '../../exercicios/servico-di/servico-di';

@Component({
  selector: 'app-servico-di-pagina',
  imports: [ServicoDi, ServicoDiExercicio],
  templateUrl: './servico-di-pagina.html',
  styleUrl: './servico-di-pagina.css',
})
export class ServicoDiPagina {}
