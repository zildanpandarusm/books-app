import { inject, Injectable } from '@angular/core';
import { Book } from './book-list-model';
import { signal } from '@angular/core';
import { LoggerService } from '../core/services/logger-service';

@Injectable({ providedIn: 'root' })
export class BookListService {
  private visitedListPage = signal(false);
  private books: Book[] = [
    {
      id: 1,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      year: 2017,
      description:
        'Buku ini membahas prinsip-prinsip arsitektur perangkat lunak yang bersih, berkelanjutan, dan mudah dirawat.',
      available: true,
    },
    {
      id: 2,
      title: 'Angular for Beginners',
      author: 'John Doe',
      year: 2022,
      description:
        'Panduan praktis untuk pemula yang ingin belajar membuat aplikasi web menggunakan Angular dari dasar.',
      available: true,
    },
    {
      id: 3,
      title: 'TypeScript Deep Dive',
      author: 'Basarat Ali Syed',
      year: 2021,
      description:
        'Buku ini menyelami berbagai fitur TypeScript secara mendalam, cocok untuk developer JavaScript yang ingin meningkatkan kemampuan.',
      available: true,
    },
    {
      id: 4,
      title: 'The Pragmatic Programmer',
      author: 'Andy Hunt',
      year: 1999,
      description:
        'Kumpulan prinsip dan pendekatan praktis untuk menjadi programmer yang lebih profesional, adaptif, dan efisien.',
      available: false,
    },
  ];

  constructor(private logger: LoggerService) {}

  markVisitedListPage() {
    this.visitedListPage.set(true);
    this.logger.log('User visited list page');
  }

  hasVisitedListPage() {
    return this.visitedListPage();
  }

  getBooks(): Book[] {
    this.logger.log('Fetching all books');
    return this.books;
  }

  searchBooks(keyword: string): Book[] {
    keyword = keyword.toLowerCase();
    this.logger.log(`Searching books with keyword: ${keyword}`);
    return this.books.filter(
      (book) =>
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword)
    );
  }
  getBookById(id: number): Book | undefined {
    this.logger.log(`Fetching book by ID: ${id}`);
    return this.books.find((book) => book.id === id);
  }
}
