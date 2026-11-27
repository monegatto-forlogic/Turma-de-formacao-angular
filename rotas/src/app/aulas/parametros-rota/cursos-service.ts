import { Injectable } from '@angular/core';
import { Curso } from './curso';

@Injectable({
  providedIn: 'root',
})
export class CursosService {
  private readonly cursos: Curso[] = [
    { id: 1, nome: 'Angular' },
    { id: 2, nome: 'Java' },
    { id: 3, nome: 'TypeScript' },
  ];

  getCursos(): Curso[] {
    return this.cursos;
  }

  // Devolve undefined quando o id não existe (no original: null + laço for).
  getCurso(id: number): Curso | undefined {
    return this.cursos.find((curso) => curso.id === id);
  }
}
