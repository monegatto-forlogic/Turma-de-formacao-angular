import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DepartamentosService } from '../departamentos-service';

@Component({
  selector: 'app-ex-departamentos',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './departamentos.html',
  styleUrl: './departamentos.css',
})
export class Departamentos {
  protected readonly departamentos = inject(DepartamentosService).getDepartamentos();
}
