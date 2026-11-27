import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunosService } from '../alunos-service';

@Component({
  selector: 'app-aluno-detalhe',
  templateUrl: './aluno-detalhe.html',
  styleUrl: './aluno-detalhe.css',
})
export class AlunoDetalhe {
  private readonly alunosService = inject(AlunosService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // ":id" da rota filha, ligado pelo withComponentInputBinding().
  readonly id = input<string>();

  protected readonly aluno = computed(() => this.alunosService.getAluno(Number(this.id())));

  editar(): void {
    // Relativo à rota atual (alunos/1): ['editar'] → alunos/1/editar.
    this.router.navigate(['editar'], { relativeTo: this.route });
  }
}
