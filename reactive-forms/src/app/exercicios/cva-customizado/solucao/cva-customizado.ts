import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputField } from '../../../shared/input-field/input-field';

@Component({
  selector: 'app-ex-cva-customizado-solucao',
  imports: [ReactiveFormsModule, InputField],
  templateUrl: './cva-customizado.html',
  styleUrl: './cva-customizado.css',
})
export class CvaCustomizadoSolucao {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    nomeCompleto: ['', [Validators.required, Validators.maxLength(60)]],
  });
}
