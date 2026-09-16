import { Component } from '@angular/core';

interface Usuario {
  nome: string;
  endereco?: {
    cidade?: {
      nome: string;
    } | null;
  } | null;
}

@Component({
  selector: 'app-ex-operador-elvis-solucao',
  imports: [],
  templateUrl: './operador-elvis.html',
  styleUrl: './operador-elvis.css',
})
export class OperadorElvisSolucao {
  usuario: Usuario = {
    nome: 'Ana',
    endereco: null,
  };
}
