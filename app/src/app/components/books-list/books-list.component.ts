import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import './books-list.component.css';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css'
})
export class BooksListComponent implements OnInit {
  books = signal<Book[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading.set(true);
    this.error.set(null);
    this.bookService.getAllBooks().subscribe({
      next: (data) => {
        this.books.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar livros');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  viewBook(id: string): void {
    this.router.navigate(['/books', id]);
  }

  editBook(id: string): void {
    this.router.navigate(['/books', id, 'edit']);
  }

  deleteBook(id: string): void {
    if (confirm('Tem certeza que deseja deletar este livro?')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          this.loadBooks();
        },
        error: (err) => {
          this.error.set('Erro ao deletar livro');
          console.error(err);
        }
      });
    }
  }

  createNewBook(): void {
    this.router.navigate(['/books/new']);
  }
}
