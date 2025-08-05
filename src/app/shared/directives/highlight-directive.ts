import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[highlight]',
  standalone: false,
})
export class HighlightDirective implements OnChanges {
  @Input('highlight') color: string = '';
  defaultColor = 'lightgray';

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    this.el.nativeElement.style.color = this.color || this.defaultColor;
  }
}
