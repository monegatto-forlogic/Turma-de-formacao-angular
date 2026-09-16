import { Component } from '@angular/core';
import { PipeCustomizadoPuro } from '../../aulas/pipe-customizado-puro/pipe-customizado-puro';
import { PipeCustomizadoPuro as PipeCustomizadoPuroExercicio } from '../../exercicios/pipe-customizado-puro/pipe-customizado-puro';

@Component({
  selector: 'app-pipe-customizado-puro-pagina',
  imports: [PipeCustomizadoPuro, PipeCustomizadoPuroExercicio],
  templateUrl: './pipe-customizado-puro-pagina.html',
  styleUrl: './pipe-customizado-puro-pagina.css',
})
export class PipeCustomizadoPuroPagina {}
