import { Component, Input, forwardRef } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ErrorMsg } from '../error-msg/error-msg';

@Component({
  selector: 'app-input-field',
  imports: [ErrorMsg],
  templateUrl: './input-field.html',
  styleUrl: './input-field.css',
  host: {
    // evita "id" duplicado no DOM: o atributo passado vira o id do <input>
    // interno (via [id]="id" no template); sem isso, o Angular também
    // aplicaria o mesmo id literal no host <app-input-field>.
    '[attr.id]': 'null',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputField),
      multi: true,
    },
  ],
})
export class InputField implements ControlValueAccessor {
  @Input() id = '';
  @Input() label = '';
  @Input() type = 'text';
  @Input() control?: AbstractControl;

  protected valor = '';
  protected desabilitado = false;

  private onChange: (valor: string) => void = () => {};
  protected onTouched: () => void = () => {};

  writeValue(valor: string): void {
    this.valor = valor ?? '';
  }

  registerOnChange(fn: (valor: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.desabilitado = isDisabled;
  }

  aoDigitar(valor: string) {
    this.valor = valor;
    this.onChange(valor);
  }
}
