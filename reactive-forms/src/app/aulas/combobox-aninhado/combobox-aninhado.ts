import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { of, switchMap } from 'rxjs';
import { Cidade } from '../../shared/models/cidade';
import { EstadoBr } from '../../shared/models/estado-br';
import { Dropdown } from '../../shared/services/dropdown';

@Component({
  selector: 'app-combobox-aninhado',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-aninhado.html',
  styleUrl: './combobox-aninhado.css',
})
export class ComboboxAninhado implements OnInit {
  private formBuilder = inject(FormBuilder);
  private dropdown = inject(Dropdown);

  estados = signal<EstadoBr[]>([]);
  cidades = signal<Cidade[]>([]);

  formulario = this.formBuilder.group({
    estado: this.formBuilder.control<string | null>(null),
    cidade: this.formBuilder.control<string | null>(null),
  });

  ngOnInit() {
    this.dropdown.getEstadosBr().subscribe((estados) => this.estados.set(estados));

    this.formulario.controls.estado.valueChanges
      .pipe(
        switchMap((sigla) => {
          this.formulario.controls.cidade.setValue(null);
          const estado = this.estados().find((item) => item.sigla === sigla);
          return estado ? this.dropdown.getCidades(estado.id) : of([]);
        }),
      )
      .subscribe((cidades) => this.cidades.set(cidades));
  }
}
