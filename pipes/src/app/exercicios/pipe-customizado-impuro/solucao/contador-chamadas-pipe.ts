import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'contadorChamadasSolucao',
  pure: false,
})
export class ContadorChamadasPipeSolucao implements PipeTransform {
  chamadas = 0;

  transform(valor: string): string {
    this.chamadas++;
    return `${valor} (chamado ${this.chamadas}x)`;
  }
}
