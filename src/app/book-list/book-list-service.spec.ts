import { BookListService } from './book-list-service';
import { LoggerService } from '../core/services/logger-service';
import { TestBed } from '@angular/core/testing';

describe('BookListService', () => {
  let service: BookListService;
  let loggerSpy: jasmine.SpyObj<LoggerService>;

  beforeEach(() => {
    loggerSpy = jasmine.createSpyObj('LoggerService', ['log']);
    TestBed.configureTestingModule({
      providers: [
        BookListService,
        { provide: LoggerService, useValue: loggerSpy },
      ],
    });

    service = TestBed.inject(BookListService);
  });

  it('should fetch all books', () => {
    const books = service.getBooks();
    expect(books.length).toBeGreaterThan(0);
    expect(loggerSpy.log).toHaveBeenCalledWith('Fetching all books');
  });

  it('should search books with keyword', () => {
    const results = service.searchBooks('clean');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].title).toContain('Clean');
    expect(loggerSpy.log).toHaveBeenCalledWith(
      'Searching books with keyword: clean'
    );
  });

  it('should get book by ID', () => {
    const book = service.getBookById(2);
    expect(book?.title).toBe('Angular for Beginners');
    expect(loggerSpy.log).toHaveBeenCalledWith('Fetching book by ID: 2');
  });

  it('should mark and check if list page visited', () => {
    expect(service.hasVisitedListPage()).toBeFalse();
    service.markVisitedListPage();
    expect(service.hasVisitedListPage()).toBeTrue();
    expect(loggerSpy.log).toHaveBeenCalledWith('User visited list page');
  });
});
