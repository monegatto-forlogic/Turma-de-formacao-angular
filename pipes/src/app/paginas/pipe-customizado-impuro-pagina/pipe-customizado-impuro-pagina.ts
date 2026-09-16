import { Component } from '@angular/core';
import { PipeCustomizadoImpuro } from '../../aulas/pipe-customizado-impuro/pipe-customizado-impuro';
import { PipeCustomizadoImpuro as PipeCustomizadoImpuroExercicio } from '../../exercicios/pipe-customizado-impuro/pipe-customizado-impuro';

@Component({
  selector: 'app-pipe-customizado-impuro-pagina',
  imports: [PipeCustomizadoImpuro, PipeCustomizadoImpuroExercicio],
  templateUrl: './pipe-customizado-impuro-pagina.html',
  styleUrl: './pipe-customizado-impuro-pagina.css',
})
export class PipeCustomizadoImpuroPagina {}
