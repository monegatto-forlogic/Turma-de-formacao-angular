import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'contadorChamadas',
  // TODO: pipes puros (padrão) só reexecutam quando os argumentos mudam de valor.
  // Descomente a linha abaixo para torná-lo impuro (reexecuta a cada ciclo de
  // detecção de mudanças, mesmo sem o valor de entrada mudar):
  // pure: false,
})
export class ContadorChamadasPipe implements PipeTransform {
  chamadas = 0;

  transform(valor: string): string {
    // TODO: incremente "chamadas" e retorne algo como `${valor} (chamado Nx)`
    return valor;
  }
}
