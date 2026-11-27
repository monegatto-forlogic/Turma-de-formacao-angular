import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { Curso } from '../../shared/models/curso';
import { Alertas } from '../../shared/services/alertas';
import { CursosCrud } from './cursos-crud';

@Component({
  selector: 'app-crud-generico',
  imports: [ReactiveFormsModule],
  templateUrl: './crud-generico.html',
  styleUrl: './crud-generico.css',
})
export class CrudGenerico {
  private readonly cursosCrud = inject(CursosCrud);
  private readonly alertas = inject(Alertas);
  private readonly destroyRef = inject(DestroyRef);

  cursos = signal<Curso[]>([]);
  carregando = signal(false);

  novoCurso = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)],
  });

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);

    this.cursosCrud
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

  adicionar(): void {
    if (this.novoCurso.invalid) {
      this.novoCurso.markAsTouched();
      return;
    }

    // Sem id → o CrudService faz POST.
    this.cursosCrud
      .salvar({ nome: this.novoCurso.value })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (curso) => {
          this.alertas.sucesso(`Curso "${curso.nome}" criado com id ${curso.id}.`);
          this.novoCurso.reset();
          this.carregar();
        },
        error: () => this.alertas.erro('Erro ao criar curso, tente novamente!'),
      });
  }

  remover(curso: Curso): void {
    if (!confirm(`Remover o curso "${curso.nome}"?`)) {
      return;
    }

    this.cursosCrud
      .remover(curso.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.alertas.sucesso('Curso removido com sucesso!');
          this.carregar();
        },
        error: () => this.alertas.erro('Erro ao remover curso. Tente novamente mais tarde.'),
      });
  }
}
