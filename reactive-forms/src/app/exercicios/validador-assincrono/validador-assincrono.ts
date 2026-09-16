import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { VerificaEmail } from '../../shared/services/verifica-email';

@Component({
  selector: 'app-ex-validador-assincrono',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './validador-assincrono.html',
  styleUrl: './validador-assincrono.css',
})
export class ValidadorAssincrono {
  private formBuilder = inject(FormBuilder);
  private verificaEmail = inject(VerificaEmail);

  formulario = this.formBuilder.nonNullable.group({
    emailRecuperacao: ['', [Validators.required, Validators.email], [this.validarDisponivel.bind(this)]],
  });

  private validarDisponivel(control: AbstractControl<string>): Observable<ValidationErrors | null> {
    // TODO: chame this.verificaEmail.verificarEmail(control.value) e, com map(),
    // retorne { emailNaoCadastrado: true } quando o e-mail NÃO existir na base
    // (ou null quando existir).
    return of(null);
  }
}
