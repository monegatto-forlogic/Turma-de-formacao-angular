import { Injectable } from '@angular/core';

/**
 * Serviço de log usado pelos serviços de cursos das aulas.
 *
 * No curso original era `@Injectable()` + `providers: [LogService]` no AppModule.
 * Em Angular 20, `providedIn: 'root'` registra o serviço no injetor raiz da
 * aplicação — sem NgModule — e permite que ele seja removido do bundle
 * (tree-shaking) se ninguém o injetar.
 */
@Injectable({
  providedIn: 'root',
})
export class LogService {
  consoleLog(mensagem: string) {
    console.log(mensagem);
  }
}
