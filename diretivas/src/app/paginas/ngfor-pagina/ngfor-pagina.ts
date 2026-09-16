import { Component } from '@angular/core';
import { Ngfor } from '../../aulas/ngfor/ngfor';
import { Ngfor as NgforExercicio } from '../../exercicios/ngfor/ngfor';

@Component({
  selector: 'app-ngfor-pagina',
  imports: [Ngfor, NgforExercicio],
  templateUrl: './ngfor-pagina.html',
  styleUrl: './ngfor-pagina.css',
})
export class NgforPagina {}
