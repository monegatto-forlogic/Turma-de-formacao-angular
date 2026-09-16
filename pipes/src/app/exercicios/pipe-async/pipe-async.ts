import { Component } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-ex-pipe-async',
  // TODO: importe AsyncPipe de '@angular/common'
  imports: [],
  templateUrl: './pipe-async.html',
  styleUrl: './pipe-async.css',
})
export class PipeAsync {
  cotacaoDolar$ = of(5.42).pipe(delay(1000));
}
