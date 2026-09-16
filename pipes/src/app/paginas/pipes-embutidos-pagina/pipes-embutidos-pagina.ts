import { Component } from '@angular/core';
import { PipesEmbutidos } from '../../aulas/pipes-embutidos/pipes-embutidos';
import { PipesEmbutidos as PipesEmbutidosExercicio } from '../../exercicios/pipes-embutidos/pipes-embutidos';

@Component({
  selector: 'app-pipes-embutidos-pagina',
  imports: [PipesEmbutidos, PipesEmbutidosExercicio],
  templateUrl: './pipes-embutidos-pagina.html',
  styleUrl: './pipes-embutidos-pagina.css',
})
export class PipesEmbutidosPagina {}
