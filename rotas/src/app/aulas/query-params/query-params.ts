import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-query-params',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './query-params.html',
  styleUrl: './query-params.css',
})
export class QueryParams {}
