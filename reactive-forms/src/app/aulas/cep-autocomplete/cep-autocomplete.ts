import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { distinctUntilChanged, of, switchMap } from 'rxjs';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { FormValidations } from '../../shared/form-validations';
import { ConsultaCep } from '../../shared/services/consulta-cep';

@Component({
  selector: 'app-cep-autocomplete',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './cep-autocomplete.html',
  styleUrl: './cep-autocomplete.css',
})
export class CepAutocomplete {
  private formBuilder = inject(FormBuilder);
  private consultaCep = inject(ConsultaCep);

  formulario = this.formBuilder.nonNullable.group({
    cep: ['', [Validators.required, FormValidations.cepValidator]],
    rua: [''],
    bairro: [''],
    cidade: [''],
    estado: [''],
  });

  constructor() {
    this.formulario.controls.cep.statusChanges
      .pipe(
        distinctUntilChanged(),
        switchMap((status) =>
          status === 'VALID' ? this.consultaCep.consultaCep(this.formulario.controls.cep.value) : of(null),
        ),
      )
      .subscribe((endereco) => {
        if (endereco && !endereco.erro) {
          this.formulario.patchValue({
            rua: endereco.logradouro,
            bairro: endereco.bairro,
            cidade: endereco.localidade,
            estado: endereco.uf,
          });
        }
      });
  }
}
