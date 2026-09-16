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
  selector: 'app-ex-combobox-aninhado-solucao',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-aninhado.html',
  styleUrl: './combobox-aninhado.css',
})
export class ComboboxAninhadoSolucao {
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
    this.formulario.controls.categoria.valueChanges.subscribe((categoriaId) => {
      this.formulario.controls.subcategoria.setValue(null);
      this.subcategorias.set(
        categoriaId ? SUBCATEGORIAS.filter((item) => item.categoria === categoriaId) : [],
      );
    });
  }
}
