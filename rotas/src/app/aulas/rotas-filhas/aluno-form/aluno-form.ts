import { Component, computed, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AlunosService } from '../alunos-service';

// O mesmo componente atende "novo" (sem :id) e ":id/editar" (com :id).
@Component({
  selector: 'app-aluno-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './aluno-form.html',
  styleUrl: './aluno-form.css',
})
export class AlunoForm {
  private readonly alunosService = inject(AlunosService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);

  // Em "novo" não há :id na URL, então o Router passa undefined.
  readonly id = input<string>();

  protected readonly aluno = computed(() => {
    const id = this.id();
    return id === undefined ? undefined : this.alunosService.getAluno(Number(id));
  });

  protected readonly formulario = this.formBuilder.nonNullable.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    // Preenche (ou limpa) o formulário sempre que o aluno da URL muda.
    effect(() => {
      const aluno = this.aluno();
      if (aluno) {
        this.formulario.setValue({ nome: aluno.nome, email: aluno.email });
      } else {
        this.formulario.reset();
      }
    });
  }

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const salvo = this.alunosService.salvar(this.formulario.getRawValue(), this.aluno()?.id);
    // '..' volta um segmento da URL atual:
    // - editando ("alunos/1/editar"): ['..'] → "alunos/1";
    // - criando ("alunos/novo"): ['..', 4] → "alunos" + "4" → "alunos/4".
    const destino = this.aluno() ? ['..'] : ['..', salvo.id];
    this.router.navigate(destino, { relativeTo: this.route });
  }
}
