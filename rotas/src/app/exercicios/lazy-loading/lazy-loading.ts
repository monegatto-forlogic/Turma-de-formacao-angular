import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-ex-lazy-loading',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './lazy-loading.html',
  styleUrl: './lazy-loading.css',
})
export class LazyLoading {}
