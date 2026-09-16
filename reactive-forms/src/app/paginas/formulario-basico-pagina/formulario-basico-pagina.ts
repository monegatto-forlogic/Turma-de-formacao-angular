import { Component } from '@angular/core';
import { FormularioBasico } from '../../aulas/formulario-basico/formulario-basico';
import { FormularioBasico as FormularioBasicoExercicio } from '../../exercicios/formulario-basico/formulario-basico';

@Component({
  selector: 'app-formulario-basico-pagina',
  imports: [FormularioBasico, FormularioBasicoExercicio],
  templateUrl: './formulario-basico-pagina.html',
  styleUrl: './formulario-basico-pagina.css',
})
export class FormularioBasicoPagina {}
