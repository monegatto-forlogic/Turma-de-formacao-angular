import { Component } from '@angular/core';
import { Ngclass } from '../../aulas/ngclass/ngclass';
import { Ngclass as NgclassExercicio } from '../../exercicios/ngclass/ngclass';

@Component({
  selector: 'app-ngclass-pagina',
  imports: [Ngclass, NgclassExercicio],
  templateUrl: './ngclass-pagina.html',
  styleUrl: './ngclass-pagina.css',
})
export class NgclassPagina {}
