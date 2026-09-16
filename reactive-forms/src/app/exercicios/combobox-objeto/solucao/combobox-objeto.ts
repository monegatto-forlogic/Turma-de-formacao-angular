import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface Pais {
  sigla: string;
  nome: string;
}

@Component({
  selector: 'app-ex-combobox-objeto-solucao',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-objeto.html',
  styleUrl: './combobox-objeto.css',
})
export class ComboboxObjetoSolucao {
  private formBuilder = inject(FormBuilder);

  paises: Pais[] = [
    { sigla: 'BR', nome: 'Brasil' },
    { sigla: 'PT', nome: 'Portugal' },
    { sigla: 'US', nome: 'Estados Unidos' },
  ];

  formulario = this.formBuilder.group({
    pais: this.formBuilder.control<Pais | null>(null),
    aceite: this.formBuilder.nonNullable.control(false, Validators.requiredTrue),
  });

  compararPaises(pais1: Pais, pais2: Pais) {
    return pais1 && pais2 ? pais1.sigla === pais2.sigla : pais1 === pais2;
  }
}
