import { Component } from '@angular/core';
import { DiretivasCustomizadas } from '../../aulas/diretivas-customizadas/diretivas-customizadas';
import { DiretivaCustomizada as DiretivaCustomizadaExercicio } from '../../exercicios/diretiva-customizada/diretiva-customizada';

@Component({
  selector: 'app-diretivas-customizadas-pagina',
  imports: [DiretivasCustomizadas, DiretivaCustomizadaExercicio],
  templateUrl: './diretivas-customizadas-pagina.html',
  styleUrl: './diretivas-customizadas-pagina.css',
})
export class DiretivasCustomizadasPagina {}
