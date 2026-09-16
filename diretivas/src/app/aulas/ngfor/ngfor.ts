import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ngfor',
  imports: [],
  templateUrl: './ngfor.html',
  styleUrl: './ngfor.css',
})
export class Ngfor {
  cursos = signal(['Angular 20', 'Java', 'Ionic']);
}
