import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CATEGORIAS, PRODUTOS_CATALOGO } from '../produtos-catalogo';

@Component({
  selector: 'app-ex-produtos-filtrados-solucao',
  templateUrl: './produtos-filtrados.html',
  styleUrl: './produtos-filtrados.css',
})
export class ProdutosFiltradosSolucao {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly categorias = CATEGORIAS;

  // Preenchido pelo Router com ?categoria=... (withComponentInputBinding()).
  readonly categoria = input<string>();

  protected readonly produtosVisiveis = computed(() => {
    const categoria = this.categoria();
    return categoria
      ? PRODUTOS_CATALOGO.filter((produto) => produto.categoria === categoria)
      : PRODUTOS_CATALOGO;
  });

  filtrar(categoria: string | null): void {
    // null remove o query param da URL.
    this.router.navigate([], { relativeTo: this.route, queryParams: { categoria } });
  }
}
