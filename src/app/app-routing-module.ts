import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookList } from './book-list/book-list';
import { BookDetail } from './book-detail/book-detail';
import { Home } from './home/home';
import { BoodAdd } from './bood-add/bood-add';
import { visitedGuard } from './guard/visited-guard';

const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Halaman Utama',
  },
  {
    path: 'book',
    component: BookList,
    title: 'Daftar Buku',
  },
  {
    path: 'book/add',
    component: BoodAdd,
    title: 'Tambah Buku',
    canActivate: [visitedGuard],
  },
  {
    path: 'book/:id',
    component: BookDetail,
    title: 'Detail Buku',
    canActivate: [visitedGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
