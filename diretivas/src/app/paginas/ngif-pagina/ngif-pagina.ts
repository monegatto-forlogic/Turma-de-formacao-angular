import { Component } from '@angular/core';
import { Ngif } from '../../aulas/ngif/ngif';
import { Ngif as NgifExercicio } from '../../exercicios/ngif/ngif';

@Component({
  selector: 'app-ngif-pagina',
  imports: [Ngif, NgifExercicio],
  templateUrl: './ngif-pagina.html',
  styleUrl: './ngif-pagina.css',
})
export class NgifPagina {}
