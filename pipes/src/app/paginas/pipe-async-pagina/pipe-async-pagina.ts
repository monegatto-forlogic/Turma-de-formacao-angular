import { Component } from '@angular/core';
import { PipeAsync } from '../../aulas/pipe-async/pipe-async';
import { PipeAsync as PipeAsyncExercicio } from '../../exercicios/pipe-async/pipe-async';

@Component({
  selector: 'app-pipe-async-pagina',
  imports: [PipeAsync, PipeAsyncExercicio],
  templateUrl: './pipe-async-pagina.html',
  styleUrl: './pipe-async-pagina.css',
})
export class PipeAsyncPagina {}
