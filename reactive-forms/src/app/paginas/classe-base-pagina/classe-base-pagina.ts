import { Component } from '@angular/core';
import { ClasseBase } from '../../aulas/classe-base/classe-base';
import { ClasseBase as ClasseBaseExercicio } from '../../exercicios/classe-base/classe-base';

@Component({
  selector: 'app-classe-base-pagina',
  imports: [ClasseBase, ClasseBaseExercicio],
  templateUrl: './classe-base-pagina.html',
  styleUrl: './classe-base-pagina.css',
})
export class ClasseBasePagina {}
