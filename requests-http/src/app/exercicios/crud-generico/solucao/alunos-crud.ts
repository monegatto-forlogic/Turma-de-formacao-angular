import { Injectable } from '@angular/core';
import { CrudService } from '../../../shared/crud-service';
import { Aluno } from '../../../shared/models/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosCrudSolucao extends CrudService<Aluno> {
  constructor() {
    super('/api/alunos');
  }
}
