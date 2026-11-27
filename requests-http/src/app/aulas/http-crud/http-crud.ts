import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { Curso } from '../../shared/models/curso';
import { Alertas } from '../../shared/services/alertas';
import { CursosApi } from '../../shared/services/cursos-api';

@Component({
  selector: 'app-http-crud',
  imports: [ReactiveFormsModule],
  templateUrl: './http-crud.html',
  styleUrl: './http-crud.css',
})
export class HttpCrud {
  private readonly cursosApi = inject(CursosApi);
  private readonly alertas = inject(Alertas);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  cursos = signal<Curso[]>([]);
  carregando = signal(false);
  salvando = signal(false);
  enviado = signal(false);

  /** null = criando um curso novo; número = editando o curso com esse id. */
  idEmEdicao = signal<number | null>(null);

  formulario = this.formBuilder.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
  });

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);

    this.cursosApi
      .listar()
      .pipe(
        finalize(() => this.carregando.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (cursos) => this.cursos.set(cursos),
        error: () => this.alertas.erro('Erro ao carregar cursos. O backend fake está rodando?'),
      });
  }

  /** No original, "Atualizar" navegava para cursos/editar/:id e um Resolve buscava o curso. */
  editar(curso: Curso): void {
    this.cursosApi
      .buscarPorId(curso.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (cursoAtual) => {
          this.idEmEdicao.set(cursoAtual.id);
          this.formulario.setValue({ nome: cursoAtual.nome });
        },
        error: () => this.alertas.erro('Erro ao carregar o curso para edição.'),
      });
  }

  salvar(): void {
    this.enviado.set(true);
    if (this.formulario.invalid) {
      return;
    }

    const id = this.idEmEdicao() ?? undefined;
    const msgSucesso = id ? 'Curso atualizado com sucesso!' : 'Curso criado com sucesso!';
    const msgErro = id
      ? 'Erro ao atualizar curso, tente novamente!'
      : 'Erro ao criar curso, tente novamente!';

    this.salvando.set(true);

    // salvar() decide entre PUT (com id) e POST (sem id), como o save() original.
    this.cursosApi
      .salvar({ id, ...this.formulario.getRawValue() })
      .pipe(
        finalize(() => this.salvando.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.alertas.sucesso(msgSucesso);
          this.cancelar();
          this.carregar();
        },
        error: () => this.alertas.erro(msgErro),
      });
  }

  remover(curso: Curso): void {
    // O curso original usava um modal de confirmação do ngx-bootstrap.
    if (!confirm(`Tem certeza que deseja remover o curso "${curso.nome}"?`)) {
      return;
    }

    this.cursosApi
      .remover(curso.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.alertas.sucesso('Curso removido com sucesso!');
          if (this.idEmEdicao() === curso.id) {
            this.cancelar();
          }
          this.carregar();
        },
        error: () => this.alertas.erro('Erro ao remover curso. Tente novamente mais tarde.'),
      });
  }

  cancelar(): void {
    this.enviado.set(false);
    this.idEmEdicao.set(null);
    this.formulario.reset();
  }
}
