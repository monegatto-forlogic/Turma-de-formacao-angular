import { Component } from '@angular/core';
import { ValidadorCustomizado } from '../../aulas/validador-customizado/validador-customizado';
import { ValidadorCustomizado as ValidadorCustomizadoExercicio } from '../../exercicios/validador-customizado/validador-customizado';

@Component({
  selector: 'app-validador-customizado-pagina',
  imports: [ValidadorCustomizado, ValidadorCustomizadoExercicio],
  templateUrl: './validador-customizado-pagina.html',
  styleUrl: './validador-customizado-pagina.css',
})
export class ValidadorCustomizadoPagina {}
