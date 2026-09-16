# Pipes (filtros) — Angular 20

Aulas e exercícios do módulo de Pipes do [Curso Angular](https://loiane.training/cursos/angular), portados do repositório original ([`curso-angular/pipes`](https://github.com/loiane/curso-angular), Angular 10) para Angular 20.

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:4200`, redirecionando para a primeira página.

## Estrutura

- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado.
- `src/app/exercicios/` — um exercício relacionado a cada aula.
- `src/app/paginas/` — uma página por tópico, combinando a aula e o exercício correspondente. É o que o Angular Router (`app.routes.ts`) exibe em cada rota, navegável pelo menu lateral.

## Aulas

| Aula | Pasta | O que mudou para Angular 20 |
|---|---|---|
| Pipes embutidos, encadeados, parâmetros e locale | `aulas/pipes-embutidos` | Cada pipe (`uppercase`, `currency`, `date`...) vira uma classe standalone importada explicitamente. Locale `pt-BR` registrado em `main.ts`/`app.config.ts`. |
| Pipe customizado puro | `aulas/pipe-customizado-puro` | `CamelCasePipe` e `FiltroArrayPipe` viram pipes standalone; sintaxe do `@Pipe`/`PipeTransform` não muda. |
| Pipe customizado impuro | `aulas/pipe-customizado-impuro` | `FiltroArrayImpuroPipe` (`pure: false`) contrastado com o pipe puro e com a alternativa via método no componente — mesma lição do curso original, com `*ngFor` → `@for`. |
| Pipe async | `aulas/pipe-async` | `async` pipe com Promise e Observable, igual ao curso original. **Bônus Angular 20**: `toSignal()` como alternativa moderna ao `async` pipe. |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou (ou não) em relação ao curso original.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente: ficha de produto com pipes embutidos, pipe de formatação de CPF, pipe impuro que se autodescreve (mostra quantas vezes foi chamado) e uma cotação simulada com `async` pipe. Todos são **incompletos de propósito** — compilam e renderizam, mas com uma lacuna real (um pipe a implementar, um import removido) que só funciona depois que você a completa, seguindo o enunciado exibido na própria tela. A implementação de referência fica em `exercicios/<topico>/solucao/`.
