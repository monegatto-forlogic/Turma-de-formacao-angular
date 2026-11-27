import { Component } from '@angular/core';
import { EscopoInstancias } from '../../aulas/escopo-instancias/escopo-instancias';
import { EscopoInstancias as EscopoInstanciasExercicio } from '../../exercicios/escopo-instancias/escopo-instancias';

@Component({
  selector: 'app-escopo-instancias-pagina',
  imports: [EscopoInstancias, EscopoInstanciasExercicio],
  templateUrl: './escopo-instancias-pagina.html',
  styleUrl: './escopo-instancias-pagina.css',
})
export class EscopoInstanciasPagina {}
