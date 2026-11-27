import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AlunosService } from '../alunos-service';

@Component({
  selector: 'app-alunos',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './alunos.html',
  styleUrl: './alunos.css',
})
export class Alunos {
  protected readonly alunos = inject(AlunosService).todos;
}
