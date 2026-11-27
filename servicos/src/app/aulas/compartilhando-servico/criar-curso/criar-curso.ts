import { Component, inject } from '@angular/core';
import { CursosService } from '../cursos-service';
import { ReceberCursoCriado } from '../receber-curso-criado/receber-curso-criado';

@Component({
  selector: 'app-criar-curso',
  imports: [ReceberCursoCriado],
  templateUrl: './criar-curso.html',
  styleUrl: './criar-curso.css',
  // No curso original havia "providers: [CursosService]" aqui, o que criava uma
  // instância só deste componente. Sem essa linha, vale a instância do root.
})
export class CriarCurso {
  private cursosService = inject(CursosService);

  cursos = this.cursosService.cursos;

  onAddCurso(curso: string) {
    this.cursosService.addCurso(curso);
  }
}
