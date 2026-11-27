import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursosService } from '../cursos-service';

@Component({
  selector: 'app-cursos-lista',
  imports: [RouterLink],
  templateUrl: './cursos-lista.html',
  styleUrl: './cursos-lista.css',
})
export class CursosLista {
  protected readonly cursos = inject(CursosService).getCursos();
}
