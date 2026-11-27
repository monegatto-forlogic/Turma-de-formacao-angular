# Serviços — Angular 20

Aulas e exercícios do módulo de Serviços do [Curso Angular](https://loiane.training/cursos/angular), portados do repositório original ([`curso-angular/servicos`](https://github.com/loiane/curso-angular), Angular 10) para Angular 20.

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:4200`, redirecionando para a primeira página.

## Estrutura

- `src/app/shared/services/` — `LogService`, reaproveitado pelos serviços de cursos das aulas (no original, `shared/log.service.ts`).
- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado. Os serviços de cada tópico ficam na pasta do próprio tópico, para que cada um seja independente.
- `src/app/exercicios/` — um exercício relacionado a cada aula.
- `src/app/paginas/` — uma página por tópico, combinando a aula e o exercício correspondente. É o que o Angular Router (`app.routes.ts`) exibe em cada rota, navegável pelo menu lateral.

Os arquivos seguem a convenção do Angular 20 (sem o sufixo `.service`/`.component`), mas as classes de serviço mantêm o sufixo `Service` (`cursos-service.ts` → `CursosService`), como no curso original — num módulo sobre serviços, isso deixa claro na hora do `inject()` o que é serviço e o que é componente.

## Aulas

| Aula | Pasta | O que mudou para Angular 20 |
|---|---|---|
| Serviços e injeção de dependência | `aulas/servico-di` | `@Injectable()` + `providers` no `AppModule`/componente → `@Injectable({ providedIn: 'root' })`. Injeção pelo construtor → `inject()` em campo da classe (inclusive do `LogService` dentro do `CursosService`). `*ngFor` → `@for`, sem `ngOnInit`. |
| Compartilhando um serviço entre componentes | `aulas/compartilhando-servico` | `criar-curso`, `receber-curso-criado` e `cursos` portados. O `EventEmitter` de instância e o `static criouNovoCurso` (gambiarra para instâncias separadas) dão lugar a um singleton no root com estado em `signal<string[]>` exposto com `asReadonly()` e `computed()` para o último curso criado. A alternativa com `Subject`/`asObservable()` aparece na nota. |
| Escopo das instâncias (providers) | `aulas/escopo-instancias` | O original trocava `providers: [CursosService]` entre `AppModule`, módulos de feature e componentes. Aqui, cards com e sem `providers: [ContadorService]` mostram na tela o número de cada instância; a nota cobre `providedIn: 'root'`, `providers` no componente e `providers` na rota (o substituto do módulo de feature lazy). |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou (ou não) em relação ao curso original.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente: uma lista de tarefas com `TarefasService`, um placar com dois componentes irmãos (mesa e telão) e um carrinho de compras por cliente. Todos são **incompletos de propósito** — compilam e renderizam, mas com uma lacuna real (o componente que ainda não injeta o serviço, o painel que lê sinais locais em vez dos do serviço, o `providers` que falta no card e faz todos os carrinhos dividirem a mesma instância) que só funciona depois que você a completa, seguindo o enunciado exibido na própria tela. A implementação de referência fica em `exercicios/<topico>/solucao/`.
