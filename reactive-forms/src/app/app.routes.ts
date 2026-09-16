import { Routes } from '@angular/router';
import { FormularioBasicoPagina } from './paginas/formulario-basico-pagina/formulario-basico-pagina';
import { ValidadorCustomizadoPagina } from './paginas/validador-customizado-pagina/validador-customizado-pagina';
import { ValidadorAssincronoPagina } from './paginas/validador-assincrono-pagina/validador-assincrono-pagina';
import { FormArrayCheckboxesPagina } from './paginas/form-array-checkboxes-pagina/form-array-checkboxes-pagina';
import { ComboboxObjetoPagina } from './paginas/combobox-objeto-pagina/combobox-objeto-pagina';
import { ComboboxAninhadoPagina } from './paginas/combobox-aninhado-pagina/combobox-aninhado-pagina';
import { CepAutocompletePagina } from './paginas/cep-autocomplete-pagina/cep-autocomplete-pagina';
import { CvaCustomizadoPagina } from './paginas/cva-customizado-pagina/cva-customizado-pagina';
import { ClasseBasePagina } from './paginas/classe-base-pagina/classe-base-pagina';

export interface ItemNavegacao {
  path: string;
  titulo: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { path: 'formulario-basico', titulo: 'Formulário básico e validações' },
  { path: 'validador-customizado', titulo: 'Validador customizado e cruzado' },
  { path: 'validador-assincrono', titulo: 'Validador assíncrono' },
  { path: 'form-array-checkboxes', titulo: 'FormArray: checkboxes dinâmicos' },
  { path: 'combobox-objeto', titulo: 'Combobox objeto/múltiplo/radio' },
  { path: 'combobox-aninhado', titulo: 'Combobox aninhado (estado/cidade)' },
  { path: 'cep-autocomplete', titulo: 'Autocomplete de CEP' },
  { path: 'cva-customizado', titulo: 'ControlValueAccessor customizado' },
  { path: 'classe-base', titulo: 'Classe base + mensagens de erro' },
];

export const routes: Routes = [
  { path: '', redirectTo: 'formulario-basico', pathMatch: 'full' },
  {
    path: 'formulario-basico',
    component: FormularioBasicoPagina,
    title: 'Formulário básico — Reactive Forms',
  },
  {
    path: 'validador-customizado',
    component: ValidadorCustomizadoPagina,
    title: 'Validador customizado — Reactive Forms',
  },
  {
    path: 'validador-assincrono',
    component: ValidadorAssincronoPagina,
    title: 'Validador assíncrono — Reactive Forms',
  },
  {
    path: 'form-array-checkboxes',
    component: FormArrayCheckboxesPagina,
    title: 'FormArray checkboxes — Reactive Forms',
  },
  {
    path: 'combobox-objeto',
    component: ComboboxObjetoPagina,
    title: 'Combobox objeto — Reactive Forms',
  },
  {
    path: 'combobox-aninhado',
    component: ComboboxAninhadoPagina,
    title: 'Combobox aninhado — Reactive Forms',
  },
  {
    path: 'cep-autocomplete',
    component: CepAutocompletePagina,
    title: 'Autocomplete de CEP — Reactive Forms',
  },
  {
    path: 'cva-customizado',
    component: CvaCustomizadoPagina,
    title: 'ControlValueAccessor — Reactive Forms',
  },
  {
    path: 'classe-base',
    component: ClasseBasePagina,
    title: 'Classe base — Reactive Forms',
  },
];
