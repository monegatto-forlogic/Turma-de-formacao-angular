import { Component } from '@angular/core';
import { OperadorElvis } from '../../aulas/operador-elvis/operador-elvis';
import { OperadorElvis as OperadorElvisExercicio } from '../../exercicios/operador-elvis/operador-elvis';

@Component({
  selector: 'app-operador-elvis-pagina',
  imports: [OperadorElvis, OperadorElvisExercicio],
  templateUrl: './operador-elvis-pagina.html',
  styleUrl: './operador-elvis-pagina.css',
})
export class OperadorElvisPagina {}
