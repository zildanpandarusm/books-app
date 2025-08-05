import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HighlightDirective } from './highlight-directive';
import { By } from '@angular/platform-browser';

@Component({
  template: `
    <h2 [highlight]="yellowColor">Yellow Text</h2>
    <h2 [highlight]="emptyColor">Default Text</h2>
    <input [highlight]="inputColor" value="cyan" />
    <h1>No Directive</h1>
  `,
  standalone: false,
})
class TestComponent {
  yellowColor = 'yellow';
  emptyColor = '';
  inputColor = 'cyan';
}

describe('HighlightDirective (custom)', () => {
  let fixture: ComponentFixture<TestComponent>;
  let des: any[];
  let bareH1: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HighlightDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();

    des = fixture.debugElement.queryAll(By.directive(HighlightDirective));
    bareH1 = fixture.debugElement.query(By.css('h1:not([highlight])'));
  });

  it('should have three highlighted elements', () => {
    expect(des.length).toBe(3);
  });

  it('should color 1st <h2> text "yellow"', () => {
    const textColor = des[0].nativeElement.style.color;
    expect(textColor).toBe('yellow');
  });

  it('should color 2nd <h2> with default color', () => {
    const directiveInstance = des[1].injector.get(HighlightDirective);
    const textColor = des[1].nativeElement.style.color;
    expect(textColor).toBe(directiveInstance.defaultColor);
  });

  it('should color <input> text with initial value "cyan"', () => {
    const inputEl = des[2].nativeElement as HTMLInputElement;
    expect(inputEl.style.color).toBe('cyan');

    inputEl.value = 'green';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(inputEl.style.color).toBe('cyan');
  });

  it('bare <h1> should not have highlight directive', () => {
    expect(bareH1.injector.get(HighlightDirective, null)).toBeNull();
  });
});
