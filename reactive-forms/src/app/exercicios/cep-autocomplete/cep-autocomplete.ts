import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { FormValidations } from '../../shared/form-validations';
import { ConsultaCep } from '../../shared/services/consulta-cep';

@Component({
  selector: 'app-ex-cep-autocomplete',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './cep-autocomplete.html',
  styleUrl: './cep-autocomplete.css',
})
export class CepAutocomplete {
  private formBuilder = inject(FormBuilder);
  private consultaCep = inject(ConsultaCep);

  formulario = this.formBuilder.nonNullable.group({
    cep: ['', [Validators.required, FormValidations.cepValidator]],
    cidade: [''],
    estado: [''],
  });

  constructor() {
    // TODO: observe formulario.controls.cep.statusChanges (com distinctUntilChanged)
    // e, quando o status for 'VALID', chame this.consultaCep.consultaCep(...) via
    // switchMap. No subscribe, dê patchValue em cidade/estado com o resultado
    // (veja a aula "Autocomplete de CEP" para o padrão completo).
  }
}
