import { Injectable, inject } from '@angular/core';
import { LogService } from '../../shared/services/log-service';

@Injectable({
  providedIn: 'root',
})
export class CursosService {
  // Um serviço também pode injetar outros serviços com inject().
  private logService = inject(LogService);

  private cursos: string[] = ['Angular', 'Java', 'Phonegap'];

  constructor() {
    // Aparece uma única vez no console (F12), não importa quantas vezes você
    // navegue para esta página: a instância do injetor raiz é um singleton.
    console.log('CursosService (aula servico-di) criado');
  }

  getCursos(): string[] {
    this.logService.consoleLog('Obtendo lista de cursos');
    return this.cursos;
  }
}
