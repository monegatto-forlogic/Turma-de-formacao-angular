import { Component } from '@angular/core';
import { NgContent } from '../../aulas/ng-content/ng-content';
import { OperadorElvis } from '../../aulas/operador-elvis/operador-elvis';
import { NgContent as NgContentExercicio } from '../../exercicios/ng-content/ng-content';

@Component({
  selector: 'app-ng-content-pagina',
  imports: [NgContent, OperadorElvis, NgContentExercicio],
  templateUrl: './ng-content-pagina.html',
  styleUrl: './ng-content-pagina.css',
})
export class NgContentPagina {}
