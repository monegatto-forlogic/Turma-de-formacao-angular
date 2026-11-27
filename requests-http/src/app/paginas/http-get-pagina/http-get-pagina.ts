import { Component } from '@angular/core';
import { HttpGet } from '../../aulas/http-get/http-get';
import { HttpGet as HttpGetExercicio } from '../../exercicios/http-get/http-get';
import { Alerta } from '../../shared/alerta/alerta';

@Component({
  selector: 'app-http-get-pagina',
  imports: [HttpGet, HttpGetExercicio, Alerta],
  templateUrl: './http-get-pagina.html',
  styleUrl: './http-get-pagina.css',
})
export class HttpGetPagina {}
