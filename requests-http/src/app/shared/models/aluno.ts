export interface Aluno {
  id: number;
  nome: string;
  email: string;
}

/** Aluno vindo do formulário: sem `id` ao criar (POST). */
export type NovoAluno = Omit<Aluno, 'id'>;
