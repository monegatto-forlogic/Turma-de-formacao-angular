import { Component } from '@angular/core';
import { CepAutocomplete } from '../../aulas/cep-autocomplete/cep-autocomplete';
import { CepAutocomplete as CepAutocompleteExercicio } from '../../exercicios/cep-autocomplete/cep-autocomplete';

@Component({
  selector: 'app-cep-autocomplete-pagina',
  imports: [CepAutocomplete, CepAutocompleteExercicio],
  templateUrl: './cep-autocomplete-pagina.html',
  styleUrl: './cep-autocomplete-pagina.css',
})
export class CepAutocompletePagina {}
