import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Aluno } from '../../shared/models/aluno';
import { Alertas } from '../../shared/services/alertas';
import { AlunosCrud } from './alunos-crud';

@Component({
  selector: 'app-ex-crud-generico',
  imports: [],
  templateUrl: './crud-generico.html',
  styleUrl: './crud-generico.css',
})
export class CrudGenerico {
  private readonly alunosCrud = inject(AlunosCrud);
  private readonly alertas = inject(Alertas);
  private readonly destroyRef = inject(DestroyRef);

  alunos = signal<Aluno[]>([]);
  carregado = signal(false);

  constructor() {
    this.carregar();
  }

  carregar(): void {
    // TODO: depois de completar AlunosCrud, use o método herdado listar():
    //   this.alunosCrud.listar()
    //     .pipe(takeUntilDestroyed(this.destroyRef))
    //     .subscribe({
    //       next: (alunos) => { this.alunos.set(alunos); this.carregado.set(true); },
    //       error: () => this.alertas.erro('Erro ao carregar alunos.'),
    //     });
  }
}
