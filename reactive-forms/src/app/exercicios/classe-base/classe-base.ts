import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BaseForm } from '../../shared/base-form';
import { ErrorMsg } from '../../shared/error-msg/error-msg';

@Component({
  selector: 'app-ex-classe-base',
  imports: [ReactiveFormsModule, ErrorMsg],
  templateUrl: './classe-base.html',
  styleUrl: './classe-base.css',
})
export class ClasseBase extends BaseForm {
  private formBuilder = inject(FormBuilder);

  formulario: FormGroup = this.formBuilder.group({
    nota: ['', Validators.required],
    mensagem: ['', [Validators.required, Validators.minLength(10)]],
  });

  resultado: string | null = null;

  salvar() {
    // TODO: serialize this.formulario.value como JSON (JSON.stringify com
    // indentação) e guarde em "resultado", igual à aula "Classe base".
  }
}
