import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

const CURSOS = [
  { id: 1, nome: 'Angular' },
  { id: 2, nome: 'Java' },
  { id: 3, nome: 'TypeScript' },
  { id: 4, nome: 'Spring Boot' },
  { id: 5, nome: 'JavaScript' },
  { id: 6, nome: 'HTML e CSS' },
  { id: 7, nome: 'Node.js' },
  { id: 8, nome: 'Git e GitHub' },
  { id: 9, nome: 'SQL' },
  { id: 10, nome: 'Docker' },
];

const CURSOS_POR_PAGINA = 3;

@Component({
  selector: 'app-cursos-paginados',
  imports: [RouterLink],
  templateUrl: './cursos-paginados.html',
  styleUrl: './cursos-paginados.css',
})
export class CursosPaginados {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // ?pagina=2 → 2. Sem o query param (ou com lixo, ?pagina=abc) → 1.
  readonly pagina = input(1, { transform: (valor: unknown) => numberAttribute(valor, 1) });

  // ?ordem=desc → 'desc'. Sem o query param → undefined.
  readonly ordem = input<string>();

  protected readonly totalPaginas = Math.ceil(CURSOS.length / CURSOS_POR_PAGINA);

  protected readonly cursosDaPagina = computed(() => {
    const ordenados = [...CURSOS].sort((a, b) => a.nome.localeCompare(b.nome));
    if (this.ordem() === 'desc') {
      ordenados.reverse();
    }
    const inicio = (this.pagina() - 1) * CURSOS_POR_PAGINA;
    return ordenados.slice(inicio, inicio + CURSOS_POR_PAGINA);
  });

  proximaPagina(): void {
    this.irParaPagina(this.pagina() + 1);
  }

  paginaAnterior(): void {
    this.irParaPagina(this.pagina() - 1);
  }

  private irParaPagina(pagina: number): void {
    // [] + relativeTo: continua na mesma rota, só troca os query params.
    // 'merge' mantém os demais (ex.: ?ordem=desc) em vez de substituí-los.
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { pagina },
      queryParamsHandling: 'merge',
    });
  }
}
