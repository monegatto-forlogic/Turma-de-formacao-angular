import { Component } from '@angular/core';
import { ComboboxAninhado } from '../../aulas/combobox-aninhado/combobox-aninhado';
import { ComboboxAninhado as ComboboxAninhadoExercicio } from '../../exercicios/combobox-aninhado/combobox-aninhado';

@Component({
  selector: 'app-combobox-aninhado-pagina',
  imports: [ComboboxAninhado, ComboboxAninhadoExercicio],
  templateUrl: './combobox-aninhado-pagina.html',
  styleUrl: './combobox-aninhado-pagina.css',
})
export class ComboboxAninhadoPagina {}
