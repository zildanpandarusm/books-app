import { CanActivateFn, Router } from '@angular/router';
import { BookListService } from '../book-list/book-list-service';
import { inject } from '@angular/core';

export const visitedGuard: CanActivateFn = () => {
  const bookService = inject(BookListService);
  const router = inject(Router);

  if (bookService.hasVisitedListPage()) {
    return true;
  } else {
    alert('Kamu harus buka halaman Daftar Buku dulu.');
    return router.parseUrl('/book');
  }
};
