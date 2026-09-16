import { Component } from '@angular/core';
import { ComboboxObjeto } from '../../aulas/combobox-objeto/combobox-objeto';
import { ComboboxObjeto as ComboboxObjetoExercicio } from '../../exercicios/combobox-objeto/combobox-objeto';

@Component({
  selector: 'app-combobox-objeto-pagina',
  imports: [ComboboxObjeto, ComboboxObjetoExercicio],
  templateUrl: './combobox-objeto-pagina.html',
  styleUrl: './combobox-objeto-pagina.css',
})
export class ComboboxObjetoPagina {}
