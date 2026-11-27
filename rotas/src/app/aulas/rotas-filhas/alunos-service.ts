import { Injectable, signal } from '@angular/core';
import { Aluno } from './aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunosService {
  // Em um signal: quem lê (lista, detalhe) se atualiza sozinho após salvar.
  private readonly alunos = signal<Aluno[]>([
    { id: 1, nome: 'Aluno 01', email: 'aluno01@email.com' },
    { id: 2, nome: 'Aluno 02', email: 'aluno02@email.com' },
    { id: 3, nome: 'Aluno 03', email: 'aluno03@email.com' },
  ]);

  readonly todos = this.alunos.asReadonly();

  getAluno(id: number): Aluno | undefined {
    return this.alunos().find((aluno) => aluno.id === id);
  }

  // Sem id: cria um aluno novo. Com id: atualiza o existente. Devolve o salvo.
  salvar(dados: Omit<Aluno, 'id'>, id?: number): Aluno {
    if (id !== undefined) {
      const atualizado: Aluno = { id, ...dados };
      this.alunos.update((lista) => lista.map((aluno) => (aluno.id === id ? atualizado : aluno)));
      return atualizado;
    }
    const novo: Aluno = { id: Math.max(0, ...this.alunos().map((aluno) => aluno.id)) + 1, ...dados };
    this.alunos.update((lista) => [...lista, novo]);
    return novo;
  }
}
