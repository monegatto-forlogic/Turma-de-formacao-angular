# Reactive Forms — Angular 20

Aulas e exercícios do módulo de Reactive Forms do [Curso Angular](https://loiane.training/cursos/angular), portados da parte reativa de [`curso-angular/forms`](https://github.com/loiane/curso-angular) (Angular 10) para Angular 20. Template-driven forms está fora de escopo — apenas a parte reativa foi portada.

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:4200`, redirecionando para a primeira página.

## Estrutura

- `src/app/shared/` — infraestrutura reaproveitada por todas as aulas: `ErrorMsg` (exibe erro do campo tocado), `InputField` (`ControlValueAccessor` customizado), `BaseForm` (classe abstrata com `aoSubmeter`/`resetar`), `FormValidations` (validadores customizados), serviços (`ConsultaCep`, `Dropdown`, `VerificaEmail`) e modelos.
- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado.
- `src/app/exercicios/` — um exercício relacionado a cada aula.
- `src/app/paginas/` — uma página por tópico, combinando a aula e o exercício correspondente. É o que o Angular Router (`app.routes.ts`) exibe em cada rota, navegável pelo menu lateral.

## Aulas

| Aula | Pasta | Destaque da adaptação para Angular 20 |
|---|---|---|
| Formulário básico e validações | `aulas/formulario-basico` | **Reactive Forms tipados** (`formBuilder.nonNullable.group`) — o recurso central desta modernização, ausente no curso original (Angular 10). |
| Validador customizado e cruzado | `aulas/validador-customizado` | `cepValidator`/`equalsTo` agora tipados com `AbstractControl`/`ValidationErrors`. |
| Validador assíncrono | `aulas/validador-assincrono` | Mesma API (3º argumento do `FormBuilder`), `VerificaEmail` injetado com `inject()`. |
| FormArray: checkboxes dinâmicos | `aulas/form-array-checkboxes` | `FormArray<FormControl<boolean>>` tipado; `@for` no lugar de `*ngFor` com `getFrameworksControls()`. |
| Combobox objeto/múltiplo/radio/checkbox | `aulas/combobox-objeto` | `Validators.requiredTrue` no lugar do hack `Validators.pattern('true')` do curso original. |
| Combobox aninhado (estado/cidade) | `aulas/combobox-aninhado` | Cascata via `valueChanges` + `switchMap` idêntica; listas agora em `signal()`. |
| Autocomplete de CEP (ViaCEP) | `aulas/cep-autocomplete` | Mesma ideia (`statusChanges` + `switchMap` + `patchValue`); serviço tipado e import do RxJS corrigido. |
| ControlValueAccessor customizado | `aulas/cva-customizado` | `InputField` sem o `[(ngModel)]` interno híbrido do original — só `writeValue`/evento `(input)`. |
| Classe base + mensagens de erro | `aulas/classe-base` | `BaseForm` modernizado (`inject()`), com nota honesta sobre o trade-off de tipagem ao herdar de uma classe base genérica. |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou (ou não) em relação ao curso original.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente: cadastro de contato, confirmação de senha, verificação de email para recuperação de senha, seleção de áreas de interesse, seletor de país, categoria → subcategoria, CEP enxuto, campo de nome via CVA e formulário de feedback com `BaseForm`. Todos são **incompletos de propósito** — o formulário renderiza e não quebra, mas uma parte real (um validador, uma assinatura de `valueChanges`, a conexão de um `formControlName`) fica faltando, com o enunciado explicando o que fazer diretamente na tela. A implementação de referência fica em `exercicios/<topico>/solucao/`.

## Dados estáticos

`public/dados/estados-br.json`, `cidades.json` e `emails-cadastrados.json` alimentam os serviços `Dropdown` e `VerificaEmail` (dados fictícios, sem API externa). `ConsultaCep` é o único serviço que chama uma API real (ViaCEP).
