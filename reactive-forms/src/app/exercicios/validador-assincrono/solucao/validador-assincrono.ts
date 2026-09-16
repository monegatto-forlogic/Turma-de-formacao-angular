import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { ErrorMsg } from '../../../shared/error-msg/error-msg';
import { VerificaEmail } from '../../../shared/services/verifica-email';

@Component({
  selector: 'app-ex-validador-assincrono-solucao',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-assincrono.html',
  styleUrl: './validador-assincrono.css',
})
export class ValidadorAssincronoSolucao {
  private formBuilder = inject(FormBuilder);
  private verificaEmail = inject(VerificaEmail);

  formulario = this.formBuilder.nonNullable.group({
    emailRecuperacao: ['', [Validators.required, Validators.email], [this.validarDisponivel.bind(this)]],
  });

  private validarDisponivel(control: AbstractControl<string>): Observable<ValidationErrors | null> {
    return this.verificaEmail
      .verificarEmail(control.value)
      .pipe(map((jaExiste) => (jaExiste ? null : { emailNaoCadastrado: true })));
  }
}
