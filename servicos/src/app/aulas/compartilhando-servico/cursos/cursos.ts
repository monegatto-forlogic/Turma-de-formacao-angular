import { Component, inject } from '@angular/core';
import { CursosService } from '../cursos-service';

@Component({
  selector: 'app-cursos',
  imports: [],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos {
  private cursosService = inject(CursosService);

  // Antes: CursosService.criouNovoCurso.subscribe(curso => this.cursos.push(curso))
  // — um EventEmitter "static" para contornar o fato de cada componente ter a
  // sua própria instância. Com uma instância única no root, ler o signal basta.
  cursos = this.cursosService.cursos;
  totalCriados = this.cursosService.totalCriados;
}
