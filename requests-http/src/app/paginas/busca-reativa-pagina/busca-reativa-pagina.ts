import { Component } from '@angular/core';
import { BuscaReativa } from '../../aulas/busca-reativa/busca-reativa';
import { BuscaReativa as BuscaReativaExercicio } from '../../exercicios/busca-reativa/busca-reativa';

@Component({
  selector: 'app-busca-reativa-pagina',
  imports: [BuscaReativa, BuscaReativaExercicio],
  templateUrl: './busca-reativa-pagina.html',
  styleUrl: './busca-reativa-pagina.css',
})
export class BuscaReativaPagina {}
