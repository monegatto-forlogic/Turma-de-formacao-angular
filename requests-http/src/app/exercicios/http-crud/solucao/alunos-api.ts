import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Aluno, NovoAluno } from '../../../shared/models/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosApiSolucao {
  private readonly http = inject(HttpClient);
  private readonly API = '/api/alunos';

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.API);
  }

  criar(aluno: NovoAluno): Observable<Aluno> {
    return this.http.post<Aluno>(this.API, aluno);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
