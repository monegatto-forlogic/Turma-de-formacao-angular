import { Component } from '@angular/core';
import { CrudGenerico } from '../../aulas/crud-generico/crud-generico';
import { CrudGenerico as CrudGenericoExercicio } from '../../exercicios/crud-generico/crud-generico';
import { Alerta } from '../../shared/alerta/alerta';

@Component({
  selector: 'app-crud-generico-pagina',
  imports: [CrudGenerico, CrudGenericoExercicio, Alerta],
  templateUrl: './crud-generico-pagina.html',
  styleUrl: './crud-generico-pagina.css',
})
export class CrudGenericoPagina {}
