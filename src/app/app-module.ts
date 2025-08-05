import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { BookList } from './book-list/book-list';
import { BookDetail } from './book-detail/book-detail';
import { Home } from './home/home';
import { BookItem } from './book-item/book-item';
import { BoodAdd } from './bood-add/bood-add';
import { AvailablePipe } from './shared/pipes/available-pipe';
import { HighlightDirective } from './shared/directives/highlight-directive';

@NgModule({
  declarations: [
    App,
    BookList,
    BookDetail,
    Home,
    BookItem,
    BoodAdd,
    AvailablePipe,
    HighlightDirective,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
