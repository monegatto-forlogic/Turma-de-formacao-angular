import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Aluno } from '../../../shared/models/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosApiSolucao {
  private readonly http = inject(HttpClient);
  private readonly API = '/api/alunos';

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.API);
  }
}
