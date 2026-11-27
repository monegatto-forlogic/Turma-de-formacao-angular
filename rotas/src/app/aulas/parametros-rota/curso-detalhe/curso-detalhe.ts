import { Component, computed, effect, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CursosService } from '../cursos-service';

@Component({
  selector: 'app-curso-detalhe',
  imports: [RouterLink],
  templateUrl: './curso-detalhe.html',
  styleUrl: './curso-detalhe.css',
})
export class CursoDetalhe {
  private readonly cursosService = inject(CursosService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Forma 1 (recomendada): o Router preenche este input com o ":id" da URL,
  // graças ao withComponentInputBinding() em app.config.ts. Parâmetros de
  // rota chegam sempre como string.
  readonly id = input<string>();

  // Forma 2 (alternativa): ler o Observable paramMap do ActivatedRoute e
  // convertê-lo em signal com toSignal() — também sem Subscription manual.
  protected readonly idViaParamMap = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id'))),
  );

  protected readonly curso = computed(() => this.cursosService.getCurso(Number(this.id())));

  constructor() {
    // Roda de novo toda vez que o id (e portanto o curso) muda.
    effect(() => {
      if (this.id() !== undefined && !this.curso()) {
        // '..' sai de "cursos/99" para "cursos"; depois entra em "nao-encontrado".
        // replaceUrl: substitui "cursos/99" no histórico — senão o botão
        // voltar do navegador cairia de novo em "cursos/99" e redirecionaria.
        this.router.navigate(['../nao-encontrado'], { relativeTo: this.route, replaceUrl: true });
      }
    });
  }
}
