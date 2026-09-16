import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltroArrayPipe } from '../pipes-customizados/filtro-array-pipe';
import { FiltroArrayImpuroPipe } from '../pipes-customizados/filtro-array-impuro-pipe';

@Component({
  selector: 'app-pipe-customizado-impuro',
  imports: [FormsModule, FiltroArrayPipe, FiltroArrayImpuroPipe],
  templateUrl: './pipe-customizado-impuro.html',
  styleUrl: './pipe-customizado-impuro.css',
})
export class PipeCustomizadoImpuro {
  cursos = signal(['Angular', 'Java', 'Ionic', 'React']);
  filtro = '';
  ciclos = 0;

  forcarNovoCiclo() {
    this.ciclos++;
  }

  obterCursosFiltrados(): string[] {
    const termo = this.filtro.toLowerCase();
    return this.cursos().filter((curso) => curso.toLowerCase().includes(termo));
  }
}
