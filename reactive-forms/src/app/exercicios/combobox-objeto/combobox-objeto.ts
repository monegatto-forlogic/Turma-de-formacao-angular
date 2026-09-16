import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

interface Pais {
  sigla: string;
  nome: string;
}

@Component({
  selector: 'app-ex-combobox-objeto',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-objeto.html',
  styleUrl: './combobox-objeto.css',
})
export class ComboboxObjeto {
  private formBuilder = inject(FormBuilder);

  paises: Pais[] = [
    { sigla: 'BR', nome: 'Brasil' },
    { sigla: 'PT', nome: 'Portugal' },
    { sigla: 'US', nome: 'Estados Unidos' },
  ];

  formulario = this.formBuilder.group({
    pais: this.formBuilder.control<Pais | null>(null),
    // TODO: torne este campo obrigatoriamente marcado (dica: Validators.requiredTrue)
    aceite: this.formBuilder.nonNullable.control(false),
  });

  compararPaises(pais1: Pais, pais2: Pais) {
    return pais1 && pais2 ? pais1.sigla === pais2.sigla : pais1 === pais2;
  }
}
