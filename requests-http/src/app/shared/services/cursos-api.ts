import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { Curso, CursoParaSalvar } from '../models/curso';

/**
 * Port do CursosService do curso original. A URL não vem mais de
 * environment.API: o proxy do dev server (proxy.conf.json) encaminha /api para
 * o backend fake em http://localhost:3000.
 */
@Injectable({
  providedIn: 'root',
})
export class CursosApi {
  private readonly http = inject(HttpClient);
  private readonly API = '/api/cursos';

  listar(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.API).pipe(
      delay(800), // atraso artificial para o estado "carregando" ficar visível
      tap((cursos) => console.log('Cursos recebidos', cursos)),
    );
  }

  buscarPorId(id: number): Observable<Curso> {
    return this.http.get<Curso>(`${this.API}/${id}`);
  }

  /** Igual ao save() original: com id → PUT (atualizar); sem id → POST (criar). */
  salvar(curso: CursoParaSalvar): Observable<Curso> {
    if (curso.id) {
      return this.atualizar(curso.id, curso);
    }
    return this.criar(curso);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  /** Busca por nome (json-server 0.17: GET /cursos?nome_like=<regex>). */
  buscarPorNome(termo: string): Observable<Curso[]> {
    // nome_like é interpretado como expressão regular pelo json-server:
    // escapamos caracteres especiais para "c++" não virar uma regex inválida.
    const termoEscapado = termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const params = new HttpParams().set('nome_like', termoEscapado);
    return this.http.get<Curso[]>(this.API, { params });
  }

  private criar(curso: CursoParaSalvar): Observable<Curso> {
    return this.http.post<Curso>(this.API, curso);
  }

  private atualizar(id: number, curso: CursoParaSalvar): Observable<Curso> {
    return this.http.put<Curso>(`${this.API}/${id}`, curso);
  }
}
