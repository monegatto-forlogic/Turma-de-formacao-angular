import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Aluno } from '../../../shared/models/aluno';
import { Alertas } from '../../../shared/services/alertas';
import { AlunosCrudSolucao } from './alunos-crud';

@Component({
  selector: 'app-ex-crud-generico-solucao',
  imports: [],
  templateUrl: './crud-generico.html',
  styleUrl: './crud-generico.css',
})
export class CrudGenericoSolucao {
  private readonly alunosCrud = inject(AlunosCrudSolucao);
  private readonly alertas = inject(Alertas);
  private readonly destroyRef = inject(DestroyRef);

  alunos = signal<Aluno[]>([]);
  carregado = signal(false);

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this.alunosCrud
      .listar()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (alunos) => {
          this.alunos.set(alunos);
          this.carregado.set(true);
        },
        error: () => this.alertas.erro('Erro ao carregar alunos. O backend fake está rodando?'),
      });
  }
}
