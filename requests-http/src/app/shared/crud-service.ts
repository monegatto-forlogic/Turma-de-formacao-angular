import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { delay } from 'rxjs/operators';

/** Registro vindo de um formulário: sem `id` ao criar (POST), com `id` ao editar (PUT). */
export type RegistroParaSalvar<T extends { id?: number }> = Omit<T, 'id'> & { id?: number };

/**
 * Serviço CRUD genérico (port do CrudService<T> do curso original).
 *
 * Cada recurso cria uma subclasse `@Injectable` que só informa a URL:
 *
 *   export class CursosCrud extends CrudService<Curso> {
 *     constructor() { super('/api/cursos'); }
 *   }
 *
 * O HttpClient vem de inject() — a subclasse não precisa mais recebê-lo no
 * construtor e repassá-lo com super(http, url), como no original.
 */
export abstract class CrudService<T extends { id?: number }> {
  protected readonly http = inject(HttpClient);

  constructor(protected readonly url: string) {}

  listar(): Observable<T[]> {
    return this.http.get<T[]>(this.url).pipe(delay(500));
  }

  buscarPorId(id: number): Observable<T> {
    return this.http.get<T>(`${this.url}/${id}`);
  }

  /** Com id → PUT (atualizar); sem id → POST (criar). */
  salvar(registro: RegistroParaSalvar<T>): Observable<T> {
    if (registro.id) {
      return this.atualizar(registro.id, registro);
    }
    return this.criar(registro);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  private criar(registro: RegistroParaSalvar<T>): Observable<T> {
    return this.http.post<T>(this.url, registro);
  }

  private atualizar(id: number, registro: RegistroParaSalvar<T>): Observable<T> {
    return this.http.put<T>(`${this.url}/${id}`, registro);
  }
}
