import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpfSolucao',
})
export class CpfPipeSolucao implements PipeTransform {
  transform(valor: string): string {
    const digitos = (valor ?? '').replace(/\D/g, '');

    if (digitos.length !== 11) {
      return valor;
    }

    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
}
