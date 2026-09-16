import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

interface Categoria {
  id: number;
  nome: string;
}

interface Subcategoria {
  nome: string;
  categoria: number;
}

const SUBCATEGORIAS: Subcategoria[] = [
  { nome: 'Notebooks', categoria: 1 },
  { nome: 'Celulares', categoria: 1 },
  { nome: 'Camisetas', categoria: 2 },
  { nome: 'Calçados', categoria: 2 },
];

@Component({
  selector: 'app-ex-combobox-aninhado',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-aninhado.html',
  styleUrl: './combobox-aninhado.css',
})
export class ComboboxAninhado {
  private formBuilder = inject(FormBuilder);

  categorias: Categoria[] = [
    { id: 1, nome: 'Eletrônicos' },
    { id: 2, nome: 'Vestuário' },
  ];

  subcategorias = signal<Subcategoria[]>([]);

  formulario = this.formBuilder.group({
    categoria: this.formBuilder.control<number | null>(null),
    subcategoria: this.formBuilder.control<string | null>(null),
  });

  constructor() {
    // TODO: assine formulario.controls.categoria.valueChanges e, com base no id
    // selecionado, filtre SUBCATEGORIAS (campo "categoria" de cada item) e
    // atualize this.subcategorias.set(...). Lembre de limpar
    // formulario.controls.subcategoria.setValue(null) quando a categoria mudar.
  }
}
