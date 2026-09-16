import { Component } from '@angular/core';
import { ValidadorAssincrono } from '../../aulas/validador-assincrono/validador-assincrono';
import { ValidadorAssincrono as ValidadorAssincronoExercicio } from '../../exercicios/validador-assincrono/validador-assincrono';

@Component({
  selector: 'app-validador-assincrono-pagina',
  imports: [ValidadorAssincrono, ValidadorAssincronoExercicio],
  templateUrl: './validador-assincrono-pagina.html',
  styleUrl: './validador-assincrono-pagina.css',
})
export class ValidadorAssincronoPagina {}
