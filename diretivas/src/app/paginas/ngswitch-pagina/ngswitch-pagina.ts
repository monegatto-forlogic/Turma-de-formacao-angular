import { Component } from '@angular/core';
import { Ngswitch } from '../../aulas/ngswitch/ngswitch';
import { Ngswitch as NgswitchExercicio } from '../../exercicios/ngswitch/ngswitch';

@Component({
  selector: 'app-ngswitch-pagina',
  imports: [Ngswitch, NgswitchExercicio],
  templateUrl: './ngswitch-pagina.html',
  styleUrl: './ngswitch-pagina.css',
})
export class NgswitchPagina {}
