import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { FormValidations } from '../../shared/form-validations';

@Component({
  selector: 'app-validador-customizado',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-customizado.html',
  styleUrl: './validador-customizado.css',
})
export class ValidadorCustomizado {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    cep: ['', [Validators.required, FormValidations.cepValidator]],
    email: ['', [Validators.required, Validators.email]],
    confirmarEmail: ['', [FormValidations.equalsTo('email')]],
  });
}
