import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtroArray',
})
export class FiltroArrayPipe implements PipeTransform {
  transform(lista: string[], filtro: string): string[] {
    if (!filtro) {
      return lista;
    }

    const termo = filtro.toLowerCase();
    return lista.filter((item) => item.toLowerCase().includes(termo));
  }
}
