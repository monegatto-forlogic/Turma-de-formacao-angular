import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BaseForm } from '../../shared/base-form';
import { ErrorMsg } from '../../shared/error-msg/error-msg';

@Component({
  selector: 'app-classe-base',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './classe-base.html',
  styleUrl: './classe-base.css',
})
export class ClasseBase extends BaseForm {
  private formBuilder = inject(FormBuilder);

  formulario: FormGroup = this.formBuilder.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  resultado: string | null = null;

  salvar() {
    this.resultado = JSON.stringify(this.formulario.value, null, 2);
  }
}
