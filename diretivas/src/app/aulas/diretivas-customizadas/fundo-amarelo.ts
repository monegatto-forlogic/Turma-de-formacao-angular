import { Directive, ElementRef, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appFundoAmarelo]',
})
export class FundoAmarelo {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  constructor() {
    this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', 'yellow');
  }
}
