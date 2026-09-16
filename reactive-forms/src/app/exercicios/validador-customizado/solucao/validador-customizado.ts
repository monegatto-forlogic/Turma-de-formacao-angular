import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ErrorMsg } from '../../../shared/error-msg/error-msg';

function senhasIguais(outroCampo: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.parent) {
      return null;
    }

    const campo = control.parent.get(outroCampo);

    if (!campo) {
      return null;
    }

    return campo.value === control.value ? null : { senhasDiferentes: true };
  };
}

@Component({
  selector: 'app-ex-validador-customizado-solucao',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-customizado.html',
  styleUrl: './validador-customizado.css',
})
export class ValidadorCustomizadoSolucao {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    senha: ['', [Validators.required, Validators.minLength(6)]],
    confirmarSenha: ['', [senhasIguais('senha')]],
  });
}
