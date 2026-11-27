import { Component } from '@angular/core';
import { HttpCrud } from '../../aulas/http-crud/http-crud';
import { HttpCrud as HttpCrudExercicio } from '../../exercicios/http-crud/http-crud';
import { Alerta } from '../../shared/alerta/alerta';

@Component({
  selector: 'app-http-crud-pagina',
  imports: [HttpCrud, HttpCrudExercicio, Alerta],
  templateUrl: './http-crud-pagina.html',
  styleUrl: './http-crud-pagina.css',
})
export class HttpCrudPagina {}
