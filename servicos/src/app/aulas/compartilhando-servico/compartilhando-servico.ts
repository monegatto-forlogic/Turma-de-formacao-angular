import { Component } from '@angular/core';
import { CriarCurso } from './criar-curso/criar-curso';
import { Cursos } from './cursos/cursos';

@Component({
  selector: 'app-compartilhando-servico',
  imports: [CriarCurso, Cursos],
  templateUrl: './compartilhando-servico.html',
  styleUrl: './compartilhando-servico.css',
})
export class CompartilhandoServico {}
