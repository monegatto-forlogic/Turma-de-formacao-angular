import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { VerificaEmail } from '../../shared/services/verifica-email';

@Component({
  selector: 'app-validador-assincrono',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-assincrono.html',
  styleUrl: './validador-assincrono.css',
})
export class ValidadorAssincrono {
  private formBuilder = inject(FormBuilder);
  private verificaEmail = inject(VerificaEmail);

  formulario = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email], [this.validarEmailCadastrado.bind(this)]],
  });

  private validarEmailCadastrado(control: AbstractControl<string>): Observable<ValidationErrors | null> {
    return this.verificaEmail
      .verificarEmail(control.value)
      .pipe(map((jaExiste) => (jaExiste ? { emailInvalido: true } : null)));
  }
}
