import { Directive } from '@angular/core';

@Directive({
  selector: '[appHighlightMouse]',
  host: {
    '(mouseenter)': 'onMouseOver()',
    '(mouseleave)': 'onMouseLeave()',
    '[style.backgroundColor]': 'backgroundColor',
  },
})
export class HighlightMouse {
  backgroundColor = 'white';

  onMouseOver() {
    this.backgroundColor = 'yellow';
  }

  onMouseLeave() {
    this.backgroundColor = 'white';
  }
}
