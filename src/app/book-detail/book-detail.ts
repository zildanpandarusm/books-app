import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookListService } from '../book-list/book-list-service';
import { Book } from '../book-list/book-list-model';

@Component({
  selector: 'app-book-detail',
  standalone: false,
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail {
  book: Book | undefined;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookListService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam !== null) {
      const id = Number(idParam);
      this.book = this.bookService.getBookById(id);
    } else {
      this.book = undefined;
    }
  }
}
