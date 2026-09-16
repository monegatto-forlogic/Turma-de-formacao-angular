import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { FormValidations } from '../form-validations';

@Component({
  selector: 'app-error-msg',
  imports: [],
  templateUrl: './error-msg.html',
  styleUrl: './error-msg.css',
})
export class ErrorMsg {
  @Input({ required: true }) control!: AbstractControl;
  @Input({ required: true }) label!: string;

  get mensagemErro(): string | null {
    if (!this.control.errors || !this.control.touched) {
      return null;
    }

    const [primeiroErro] = Object.keys(this.control.errors);
    return FormValidations.getErrorMsg(this.label, primeiroErro, this.control.errors[primeiroErro]);
  }
}
