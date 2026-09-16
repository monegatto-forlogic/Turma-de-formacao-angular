import { Component } from '@angular/core';
import { FormArrayCheckboxes } from '../../aulas/form-array-checkboxes/form-array-checkboxes';
import { FormArrayCheckboxes as FormArrayCheckboxesExercicio } from '../../exercicios/form-array-checkboxes/form-array-checkboxes';

@Component({
  selector: 'app-form-array-checkboxes-pagina',
  imports: [FormArrayCheckboxes, FormArrayCheckboxesExercicio],
  templateUrl: './form-array-checkboxes-pagina.html',
  styleUrl: './form-array-checkboxes-pagina.css',
})
export class FormArrayCheckboxesPagina {}
