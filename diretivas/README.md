# Diretivas — Angular 20

Aulas e exercícios do módulo de Diretivas do [Curso Angular](https://loiane.training/cursos/angular), portados do repositório original ([`curso-angular/diretivas`](https://github.com/loiane/curso-angular), Angular 10) para Angular 20.

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:4200`.

## Estrutura

- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado.
- `src/app/exercicios/` — um exercício relacionado a cada aula.
- `src/app/paginas/` — uma página por tópico, combinando a aula e o exercício correspondente. É o que o Angular Router (`app.routes.ts`) exibe em cada rota, navegável pelo menu lateral.

## Aulas

| Aula | Pasta | O que mudou para Angular 20 |
|---|---|---|
| `*ngIf` | `aulas/ngif` | Vira `@if/@else`. Estado como `signal()`. |
| `*ngFor` | `aulas/ngfor` | Vira `@for (... track ...)`, com bloco `@empty`. |
| `ngSwitch` | `aulas/ngswitch` | Vira `@switch/@case/@default`. |
| `[class]`/`[ngClass]` | `aulas/ngclass` | Sintaxe igual; `NgClass` precisa ser importado no componente standalone. |
| `[style]`/`[ngStyle]` | `aulas/ngstyle` | Sintaxe igual; `NgStyle`/`FormsModule` importados no componente. |
| Operador elvis (`?.`) | `aulas/operador-elvis` | Sem mudanças de sintaxe; tipagem + `??` adicionados. |
| `ng-content` | `aulas/ng-content` | Sem mudanças — projeção de conteúdo com `select` continua igual. |
| Diretivas customizadas | `aulas/diretivas-customizadas` | `@HostListener`/`@HostBinding` → objeto `host: {...}`; DI por `inject()`; diretiva estrutural customizada (`*appNgElse`) mantida como lição de "como o `@if/@else` funciona por baixo do capô". |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou (ou não) em relação ao curso original.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente (lista de tarefas, status de pedido, alerta colorido, card reutilizável, diretiva de atributo própria) — mas **incompleto de propósito**: o componente compila e renderiza, mas tem uma lacuna real (um `@if`/`@for` faltando, um import removido, uma diretiva vazia) que só fica pronta quando você a implementa. Cada exercício mostra, na própria tela, uma caixa "Exercício" com o enunciado. A implementação completa de referência fica em `exercicios/<topico>/solucao/` — só confira depois de tentar.
