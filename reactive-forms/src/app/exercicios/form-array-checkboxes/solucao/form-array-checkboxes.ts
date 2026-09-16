import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ErrorMsg } from '../../../shared/error-msg/error-msg';
import { FormValidations } from '../../../shared/form-validations';

@Component({
  selector: 'app-ex-form-array-checkboxes-solucao',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './form-array-checkboxes.html',
  styleUrl: './form-array-checkboxes.css',
})
export class FormArrayCheckboxesSolucao {
  private formBuilder = inject(FormBuilder);

  interesses = ['Frontend', 'Backend', 'Mobile', 'DevOps', 'Dados'];

  formulario = this.formBuilder.group({
    interesses: this.formBuilder.array(
      this.interesses.map(() => this.formBuilder.nonNullable.control(false)),
      FormValidations.requiredMinCheckbox(2),
    ),
  });

  get interessesArray() {
    return this.formulario.controls.interesses as FormArray<FormControl<boolean>>;
  }
}
