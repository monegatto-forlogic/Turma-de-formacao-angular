import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';

@Component({
  selector: 'app-ex-formulario-basico',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './formulario-basico.html',
  styleUrl: './formulario-basico.css',
})
export class FormularioBasico {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    // TODO: adicione os validadores indicados no enunciado a cada campo
    // (Validators.required, Validators.minLength(3), Validators.pattern(...) etc.)
    nome: [''],
    telefone: [''],
    endereco: this.formBuilder.nonNullable.group({
      rua: [''],
      cidade: [''],
    }),
  });

  enviado: string | null = null;

  aoSubmeter() {
    if (this.formulario.valid) {
      this.enviado = JSON.stringify(this.formulario.getRawValue(), null, 2);
    } else {
      this.formulario.markAllAsTouched();
    }
  }
}
