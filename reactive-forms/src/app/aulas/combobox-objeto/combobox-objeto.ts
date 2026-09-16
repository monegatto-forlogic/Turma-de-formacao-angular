import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Dropdown } from '../../shared/services/dropdown';

interface Cargo {
  nome: string;
  nivel: string;
  desc: string;
}

@Component({
  selector: 'app-combobox-objeto',
  imports: [ReactiveFormsModule],
  templateUrl: './combobox-objeto.html',
  styleUrl: './combobox-objeto.css',
})
export class ComboboxObjeto implements OnInit {
  private formBuilder = inject(FormBuilder);
  private dropdown = inject(Dropdown);

  cargos: Cargo[] = [];
  tecnologias = this.dropdown.getTecnologias();
  newsletterOpcoes = this.dropdown.getNewsletterOpcoes();

  formulario = this.formBuilder.group({
    cargo: this.formBuilder.control<Cargo | null>(null),
    tecnologias: this.formBuilder.control<string[] | null>(null),
    newsletter: this.formBuilder.nonNullable.control('s'),
    termos: this.formBuilder.nonNullable.control(false, Validators.requiredTrue),
  });

  ngOnInit() {
    this.cargos = this.dropdown.getCargos();
  }

  compararCargos(cargo1: Cargo, cargo2: Cargo) {
    return cargo1 && cargo2 ? cargo1.nome === cargo2.nome && cargo1.nivel === cargo2.nivel : cargo1 === cargo2;
  }

  selecionarCargoPadrao() {
    this.formulario.controls.cargo.setValue({ nome: 'Dev', nivel: 'Pleno', desc: 'Dev Pl' });
  }
}
