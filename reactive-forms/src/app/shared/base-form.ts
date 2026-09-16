import { Directive } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';

@Directive()
export abstract class BaseForm {
  abstract formulario: FormGroup;

  abstract salvar(): void;

  aoSubmeter() {
    if (this.formulario.valid) {
      this.salvar();
    } else {
      this.marcarTodosComoTocados(this.formulario);
    }
  }

  resetar() {
    this.formulario.reset();
  }

  private marcarTodosComoTocados(form: FormGroup | FormArray) {
    Object.values(form.controls).forEach((controle) => {
      controle.markAsDirty();
      controle.markAsTouched();
      if (controle instanceof FormGroup || controle instanceof FormArray) {
        this.marcarTodosComoTocados(controle);
      }
    });
  }
}
