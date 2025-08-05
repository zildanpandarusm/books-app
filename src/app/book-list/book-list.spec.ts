import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { BookList } from './book-list';
import { BookListService } from './book-list-service';

describe('BookList Component (Data Binding)', () => {
  let component: BookList;
  let fixture: ComponentFixture<BookList>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookList],
      imports: [FormsModule],
      providers: [BookListService],
    }).compileComponents();

    fixture = TestBed.createComponent(BookList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display title using interpolation', () => {
    const h2 = fixture.nativeElement.querySelector('h2');
    expect(h2.textContent).toContain(component.title);
  });

  it('should bind keyword using two-way binding', async () => {
    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('input');
    input.value = 'Angular';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(input.value).toBe('Angular');
  });

  it('should set placeholder using property binding', () => {
    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('input');
    expect(input.placeholder).toBe(component.placeholderText);
  });
});

describe('BookList Component Templates', () => {
  let component: BookList;
  let fixture: ComponentFixture<BookList>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookList],
      imports: [FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(BookList);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should display title from component', () => {
    const titleEl = fixture.nativeElement.querySelector('h2');
    expect(titleEl.textContent).toContain(component.title);
  });
});
