import { Component } from '@angular/core';
import { ContadorCard } from './contador-card/contador-card';
import { ContadorCardIsolado } from './contador-card-isolado/contador-card-isolado';

@Component({
  selector: 'app-escopo-instancias',
  imports: [ContadorCard, ContadorCardIsolado],
  templateUrl: './escopo-instancias.html',
  styleUrl: './escopo-instancias.css',
})
export class EscopoInstancias {}
