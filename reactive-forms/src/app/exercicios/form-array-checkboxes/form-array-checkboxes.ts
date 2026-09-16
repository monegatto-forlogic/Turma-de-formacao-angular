import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { FormValidations } from '../../shared/form-validations';

@Component({
  selector: 'app-ex-form-array-checkboxes',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './form-array-checkboxes.html',
  styleUrl: './form-array-checkboxes.css',
})
export class FormArrayCheckboxes {
  private formBuilder = inject(FormBuilder);

  interesses = ['Frontend', 'Backend', 'Mobile', 'DevOps', 'Dados'];

  formulario = this.formBuilder.group({
    // TODO: construa um FormArray com um FormControl<boolean> (iniciando em false)
    // para cada item de "interesses", aplicando
    // FormValidations.requiredMinCheckbox(2) como validador do array.
    interesses: this.formBuilder.array<FormControl<boolean>>([]),
  });

  get interessesArray() {
    return this.formulario.controls.interesses as FormArray<FormControl<boolean>>;
  }
}
