import { Component } from '@angular/core';
import { Ngstyle } from '../../aulas/ngstyle/ngstyle';
import { Ngstyle as NgstyleExercicio } from '../../exercicios/ngstyle/ngstyle';

@Component({
  selector: 'app-ngstyle-pagina',
  imports: [Ngstyle, NgstyleExercicio],
  templateUrl: './ngstyle-pagina.html',
  styleUrl: './ngstyle-pagina.css',
})
export class NgstylePagina {}
