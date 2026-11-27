export interface Curso {
  id: number;
  nome: string;
}

/** Curso vindo do formulário: sem `id` ao criar (POST), com `id` ao editar (PUT). */
export type CursoParaSalvar = Omit<Curso, 'id'> & { id?: number };
