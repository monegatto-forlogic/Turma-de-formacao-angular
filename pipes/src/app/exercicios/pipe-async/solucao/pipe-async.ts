import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-ex-pipe-async-solucao',
  imports: [AsyncPipe],
  templateUrl: './pipe-async.html',
  styleUrl: './pipe-async.css',
})
export class PipeAsyncSolucao {
  cotacaoDolar$ = of(5.42).pipe(delay(1000));
}
