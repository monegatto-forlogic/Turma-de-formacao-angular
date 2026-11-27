import { Injectable } from '@angular/core';
import { CrudService } from '../../shared/crud-service';
import { Curso } from '../../shared/models/curso';

/**
 * Port do Cursos2Service do curso original: herda listar/buscarPorId/salvar/
 * remover do CrudService e só informa a URL do recurso.
 */
@Injectable({
  providedIn: 'root',
})
export class CursosCrud extends CrudService<Curso> {
  constructor() {
    super('/api/cursos');
  }
}
