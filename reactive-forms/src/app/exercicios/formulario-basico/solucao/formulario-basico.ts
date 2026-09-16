import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMsg } from '../../../shared/error-msg/error-msg';

@Component({
  selector: 'app-ex-formulario-basico-solucao',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './formulario-basico.html',
  styleUrl: './formulario-basico.css',
})
export class FormularioBasicoSolucao {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    telefone: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
    endereco: this.formBuilder.nonNullable.group({
      rua: ['', Validators.required],
      cidade: ['', Validators.required],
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
