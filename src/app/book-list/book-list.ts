import { Component, signal } from '@angular/core';
import { Book } from './book-list-model';
import { BookListService } from './book-list-service';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  title: string = 'Daftar Buku';
  keyword: string = '';
  books: Book[] = [];
  inputType: string = 'text';
  placeholderText: string = 'Cari buku atau penulis...';
  ariaLabelSearch = 'Tombol cari';
  ariaLabelInput = 'Kolom pencarian';
  loading = signal(false);

  constructor(private bookListService: BookListService) {}

  ngOnInit(): void {
    this.loading.set(true);
    setTimeout(() => {
      this.books = this.bookListService.getBooks();
      this.bookListService.markVisitedListPage();
      this.loading.set(false);
    }, 1000);
  }

  onSearch() {
    this.books = this.bookListService.searchBooks(this.keyword);
  }

  onReset() {
    this.keyword = '';
    this.books = this.bookListService.getBooks();
  }

  onBookSelected(book: Book) {
    console.log('Diterima dari child:', book);
  }
}
