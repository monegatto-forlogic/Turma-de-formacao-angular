import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CATEGORIAS, PRODUTOS_CATALOGO } from '../produtos-catalogo';

@Component({
  selector: 'app-ex-produtos-filtrados',
  templateUrl: './produtos-filtrados.html',
  styleUrl: './produtos-filtrados.css',
})
export class ProdutosFiltrados {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly categorias = CATEGORIAS;

  // TODO 1: declare o input `categoria` (string | undefined), preenchido pelo
  // Router a partir de ?categoria=... (withComponentInputBinding()).

  // TODO 3: filtre PRODUTOS_CATALOGO pela categoria do input (sem categoria,
  // mostre todos).
  protected readonly produtosVisiveis = computed(() => PRODUTOS_CATALOGO);

  filtrar(categoria: string | null): void {
    // TODO 2: navegue para a mesma rota trocando só o query param, ex.:
    // this.router.navigate([], { relativeTo: this.route, queryParams: { categoria } });
    // (com categoria = null, o Router remove o parâmetro da URL)
    console.log('filtrar() ainda não implementado — categoria pedida:', categoria);
  }
}
