import { Component } from '@angular/core';
import { Unsubscribe } from '../../aulas/unsubscribe/unsubscribe';
import { Unsubscribe as UnsubscribeExercicio } from '../../exercicios/unsubscribe/unsubscribe';

@Component({
  selector: 'app-unsubscribe-pagina',
  imports: [Unsubscribe, UnsubscribeExercicio],
  templateUrl: './unsubscribe-pagina.html',
  styleUrl: './unsubscribe-pagina.css',
})
export class UnsubscribePagina {}
