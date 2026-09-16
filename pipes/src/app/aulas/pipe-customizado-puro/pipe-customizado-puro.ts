import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CamelCasePipe } from '../pipes-customizados/camel-case-pipe';
import { FiltroArrayPipe } from '../pipes-customizados/filtro-array-pipe';

@Component({
  selector: 'app-pipe-customizado-puro',
  imports: [FormsModule, CamelCasePipe, FiltroArrayPipe],
  templateUrl: './pipe-customizado-puro.html',
  styleUrl: './pipe-customizado-puro.css',
})
export class PipeCustomizadoPuro {
  titulo = 'ANGULAR COM TYPESCRIPT';
  cursos = signal(['Angular', 'Java', 'Ionic', 'React']);
  filtro = '';
}
