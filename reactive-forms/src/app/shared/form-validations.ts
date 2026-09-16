import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

export class FormValidations {
  static requiredMinCheckbox(min = 1): ValidatorFn {
    return (formArray: AbstractControl): ValidationErrors | null => {
      const array = formArray as FormArray<AbstractControl<boolean | null>>;
      const totalMarcados = array.controls
        .map((controle) => controle.value)
        .reduce((total: number, marcado) => (marcado ? total + 1 : total), 0);

      return totalMarcados >= min ? null : { required: true };
    };
  }

  static cepValidator(control: AbstractControl<string | null>): ValidationErrors | null {
    const cep = control.value;

    if (cep) {
      const validaCep = /^[0-9]{8}$/;
      return validaCep.test(cep) ? null : { cepInvalido: true };
    }

    return null;
  }

  static equalsTo(outroCampo: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.parent) {
        return null;
      }

      const campo = control.parent.get(outroCampo);

      if (!campo) {
        return null;
      }

      return campo.value === control.value ? null : { equalsTo: outroCampo };
    };
  }

  static getErrorMsg(nomeCampo: string, nomeValidador: string, valorValidador?: any): string {
    const mensagens: Record<string, string> = {
      required: `${nomeCampo} é obrigatório.`,
      minlength: `${nomeCampo} precisa ter no mínimo ${valorValidador?.requiredLength} caracteres.`,
      maxlength: `${nomeCampo} precisa ter no máximo ${valorValidador?.requiredLength} caracteres.`,
      email: 'Informe um email válido.',
      cepInvalido: 'CEP inválido.',
      emailInvalido: 'Este email já está cadastrado.',
      emailNaoCadastrado: 'Este email não está cadastrado.',
      equalsTo: 'Os campos não coincidem.',
      senhasDiferentes: 'As senhas não coincidem.',
      pattern: 'Campo inválido.',
    };

    return mensagens[nomeValidador] ?? 'Campo inválido.';
  }
}
