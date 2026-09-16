import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'camelCase',
})
export class CamelCasePipe implements PipeTransform {
  transform(valor: string): string {
    if (!valor) {
      return valor;
    }

    return valor
      .toLowerCase()
      .split(' ')
      .map((palavra, indice) =>
        indice === 0 ? palavra : palavra.charAt(0).toUpperCase() + palavra.slice(1),
      )
      .join('');
  }
}
