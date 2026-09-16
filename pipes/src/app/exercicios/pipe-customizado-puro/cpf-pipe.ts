import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpf',
})
export class CpfPipe implements PipeTransform {
  transform(valor: string): string {
    // TODO: remova os caracteres não numéricos de "valor" (regex /\D/g).
    // Se o resultado não tiver 11 dígitos, retorne "valor" sem alterações.
    // Caso contrário, formate como XXX.XXX.XXX-XX.
    return valor;
  }
}
