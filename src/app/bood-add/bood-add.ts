import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { BookListService } from '../book-list/book-list-service';
import { Book } from '../book-list/book-list-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bood-add',
  standalone: false,
  templateUrl: './bood-add.html',
  styleUrl: './bood-add.css',
})
export class BoodAdd {
  bookForm!: FormGroup;

  constructor(
    private fromBuilder: FormBuilder,
    private bookService: BookListService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.bookForm = this.fromBuilder.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      year: [
        null,
        [
          Validators.required,
          Validators.min(1900),
          Validators.max(new Date().getFullYear()),
        ],
      ],
      description: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      const newBook: Book = {
        id: Date.now(),
        title: this.bookForm.value.title,
        author: this.bookForm.value.author,
        year: this.bookForm.value.year,
        description: this.bookForm.value.description,
        available: true,
      };
      this.bookService.getBooks().push(newBook);
      this.bookForm.reset();
      alert('Buku berhasil ditambahkan!');
      this.router.navigate(['/book']);
    }
  }
}
