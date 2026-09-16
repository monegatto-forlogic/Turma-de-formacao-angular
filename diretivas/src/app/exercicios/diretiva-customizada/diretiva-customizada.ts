import { Component } from '@angular/core';
import { Sublinhado } from './sublinhado';

@Component({
  selector: 'app-ex-diretiva-customizada',
  imports: [Sublinhado],
  templateUrl: './diretiva-customizada.html',
  styleUrl: './diretiva-customizada.css',
})
export class DiretivaCustomizada {}
