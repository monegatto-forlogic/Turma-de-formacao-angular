import { Component } from '@angular/core';
import { CvaCustomizado } from '../../aulas/cva-customizado/cva-customizado';
import { CvaCustomizado as CvaCustomizadoExercicio } from '../../exercicios/cva-customizado/cva-customizado';

@Component({
  selector: 'app-cva-customizado-pagina',
  imports: [CvaCustomizado, CvaCustomizadoExercicio],
  templateUrl: './cva-customizado-pagina.html',
  styleUrl: './cva-customizado-pagina.css',
})
export class CvaCustomizadoPagina {}
