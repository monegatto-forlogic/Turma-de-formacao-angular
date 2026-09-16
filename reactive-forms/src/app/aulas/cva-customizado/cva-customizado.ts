import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputField } from '../../shared/input-field/input-field';

@Component({
  selector: 'app-cva-customizado',
  imports: [ReactiveFormsModule, InputField],
  templateUrl: './cva-customizado.html',
  styleUrl: './cva-customizado.css',
})
export class CvaCustomizado {
  private formBuilder = inject(FormBuilder);

  formulario = this.formBuilder.nonNullable.group({
    apelido: ['', [Validators.required, Validators.minLength(3)]],
  });
}
