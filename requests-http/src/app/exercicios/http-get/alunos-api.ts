import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Aluno } from '../../shared/models/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosApi {
  private readonly http = inject(HttpClient);
  private readonly API = '/api/alunos';

  listar(): Observable<Aluno[]> {
    // TODO: troque o placeholder abaixo por uma requisição GET tipada para
    // this.API (http.get<Aluno[]>), como o CursosApi.listar() da aula.
    return of([]);
  }
}
