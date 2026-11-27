import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { Aluno, NovoAluno } from '../../shared/models/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosApi {
  private readonly http = inject(HttpClient);
  private readonly API = '/api/alunos';

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.API);
  }

  criar(aluno: NovoAluno): Observable<Aluno> {
    return this.http.post<Aluno>(this.API, aluno);
  }

  remover(id: number): Observable<void> {
    // TODO: faça a requisição DELETE para `${this.API}/${id}` (http.delete<void>)
    // no lugar do erro abaixo.
    return throwError(() => new Error(`remover(${id}) ainda não foi implementado`));
  }
}
