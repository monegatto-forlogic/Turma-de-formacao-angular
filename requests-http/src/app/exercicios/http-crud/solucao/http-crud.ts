import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Aluno } from '../../../shared/models/aluno';
import { Alertas } from '../../../shared/services/alertas';
import { AlunosApiSolucao } from './alunos-api';

@Component({
  selector: 'app-ex-http-crud-solucao',
  imports: [ReactiveFormsModule],
  templateUrl: './http-crud.html',
  styleUrl: './http-crud.css',
})
export class HttpCrudSolucao {
  private readonly alunosApi = inject(AlunosApiSolucao);
  private readonly alertas = inject(Alertas);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  alunos = signal<Aluno[]>([]);
  enviado = signal(false);

  formulario = this.formBuilder.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this.alunosApi
      .listar()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (alunos) => this.alunos.set(alunos),
        error: () => this.alertas.erro('Erro ao carregar alunos. O backend fake está rodando?'),
      });
  }

  criar(): void {
    this.enviado.set(true);
    if (this.formulario.invalid) {
      return;
    }

    this.alunosApi
      .criar(this.formulario.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (aluno) => {
          this.alertas.sucesso(`Aluno ${aluno.nome} cadastrado!`);
          this.enviado.set(false);
          this.formulario.reset();
          this.carregar();
        },
        error: () => this.alertas.erro('Erro ao cadastrar aluno, tente novamente!'),
      });
  }

  remover(aluno: Aluno): void {
    if (!confirm(`Remover ${aluno.nome}?`)) {
      return;
    }

    this.alunosApi
      .remover(aluno.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.alertas.sucesso(`Aluno ${aluno.nome} removido!`);
          this.carregar();
        },
        error: () => this.alertas.erro('Erro ao remover aluno. Tente novamente mais tarde.'),
      });
  }
}
