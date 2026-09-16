import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ngif',
  imports: [],
  templateUrl: './ngif.html',
  styleUrl: './ngif.css',
})
export class Ngif {
  cursos = signal<string[]>(['Angular 20']);
  mostrarCursos = signal(false);

  onMostrarCursos() {
    this.mostrarCursos.update((valor) => !valor);
  }
}
