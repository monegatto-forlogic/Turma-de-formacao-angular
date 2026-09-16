import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';

// TODO: implemente este validador cruzado (a mesma ideia de FormValidations.equalsTo
// da aula, mas escrito por você): compare o valor deste controle com o do campo
// "outroCampo" (control.parent?.get(outroCampo)) e retorne
// { senhasDiferentes: true } quando forem diferentes, ou null quando forem iguais.
function senhasIguais(outroCampo: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return null;
  };
}

@Component({
  selector: 'app-ex-validador-customizado',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-customizado.html',
  styleUrl: './validador-customizado.css',
})
export class ValidadorCustomizado {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    senha: ['', [Validators.required, Validators.minLength(6)]],
    confirmarSenha: ['', [senhasIguais('senha')]],
  });
}
