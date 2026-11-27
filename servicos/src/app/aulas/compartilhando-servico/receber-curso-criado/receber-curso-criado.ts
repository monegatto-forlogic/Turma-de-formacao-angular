import { Component, inject } from '@angular/core';
import { CursosService } from '../cursos-service';

@Component({
  selector: 'app-receber-curso-criado',
  imports: [],
  templateUrl: './receber-curso-criado.html',
  styleUrl: './receber-curso-criado.css',
})
export class ReceberCursoCriado {
  // Antes: ngOnInit() { this.cursosService.emitirCursoCriado.subscribe(...) }
  // Agora basta ler o signal: não há inscrição para criar nem para cancelar.
  ultimoCurso = inject(CursosService).ultimoCursoCriado;
}
