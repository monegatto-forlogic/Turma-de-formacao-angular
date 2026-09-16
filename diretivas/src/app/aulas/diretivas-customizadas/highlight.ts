import { Directive, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'onMouseOver()',
    '(mouseleave)': 'onMouseLeave()',
    '[style.backgroundColor]': 'backgroundColor',
  },
})
export class Highlight implements OnInit {
  @Input() defaultColor = 'white';
  @Input('appHighlight') highlightColor = 'yellow';

  backgroundColor = this.defaultColor;

  ngOnInit() {
    this.backgroundColor = this.defaultColor;
  }

  onMouseOver() {
    this.backgroundColor = this.highlightColor;
  }

  onMouseLeave() {
    this.backgroundColor = this.defaultColor;
  }
}
