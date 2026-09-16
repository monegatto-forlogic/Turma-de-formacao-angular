import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ErrorMsg } from '../../shared/error-msg/error-msg';
import { FormValidations } from '../../shared/form-validations';

@Component({
  selector: 'app-form-array-checkboxes',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './form-array-checkboxes.html',
  styleUrl: './form-array-checkboxes.css',
})
export class FormArrayCheckboxes {
  private formBuilder = inject(FormBuilder);

  frameworks = ['Angular', 'React', 'Vue', 'Svelte'];

  formulario = this.formBuilder.group({
    frameworks: this.formBuilder.array(
      this.frameworks.map(() => this.formBuilder.nonNullable.control(false)),
      FormValidations.requiredMinCheckbox(1),
    ),
  });

  get frameworksArray() {
    return this.formulario.controls.frameworks as FormArray<FormControl<boolean>>;
  }

  aoSubmeter() {
    this.formulario.markAllAsTouched();
  }
}
