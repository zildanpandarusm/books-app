import { Component } from '@angular/core';
import { Book } from '../book-list/book-list-model';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-book-item',
  standalone: false,
  templateUrl: './book-item.html',
  styleUrl: './book-item.css',
})
export class BookItem {
  @Input() book!: Book;
  @Output() selected = new EventEmitter<Book>();

  selectBook() {
    this.selected.emit(this.book);
  }
}
