import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { distinctUntilChanged, of, switchMap } from 'rxjs';
import { ErrorMsg } from '../../../shared/error-msg/error-msg';
import { FormValidations } from '../../../shared/form-validations';
import { ConsultaCep } from '../../../shared/services/consulta-cep';

@Component({
  selector: 'app-ex-cep-autocomplete-solucao',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './cep-autocomplete.html',
  styleUrl: './cep-autocomplete.css',
})
export class CepAutocompleteSolucao {
  private formBuilder = inject(FormBuilder);
  private consultaCep = inject(ConsultaCep);

  formulario = this.formBuilder.nonNullable.group({
    cep: ['', [Validators.required, FormValidations.cepValidator]],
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
          this.formulario.patchValue({ cidade: endereco.localidade, estado: endereco.uf });
        }
      });
  }
}
