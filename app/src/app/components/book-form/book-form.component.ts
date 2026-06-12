import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book, CreateBookRequest } from '../../models/book.model';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent implements OnInit {
  bookForm!: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  isEditMode = signal(false);
  bookId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id'] && params['id'] !== 'new') {
        this.bookId = params['id'];
        this.isEditMode.set(true);
        this.loadBook(params['id']);
      }
    });
  }

  initializeForm(): void {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      author: ['', [Validators.required, Validators.minLength(3)]],
      totalPages: [0, [Validators.required, Validators.min(1)]],
      currentPage: [0, [Validators.required, Validators.min(0)]],
      comment: ['']
    });
  }

  loadBook(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.bookService.getBookById(id).subscribe({
      next: (book) => {
        this.bookForm.patchValue({
          title: book.title,
          author: book.author,
          totalPages: book.totalPages,
          currentPage: book.currentPage,
          comment: book.comment
        });
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar livro');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      this.error.set('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const formValue: CreateBookRequest = this.bookForm.value;

    const operation = this.isEditMode() && this.bookId
      ? this.bookService.updateCurrentPage(this.bookId, formValue.currentPage!)
      : this.bookService.createBook(formValue);

    operation.pipe(
      tap(res => console.log('resposta:', res))
    ).subscribe({
      next: () => this.router.navigate(['/books']),
      error: (err) => console.error(err)
    });
  }

  cancel(): void {
    this.router.navigate(['/books']);
  }

  get title() {
    return this.bookForm.get('title');
  }

  get author() {
    return this.bookForm.get('author');
  }

  get totalPages() {
    return this.bookForm.get('totalPages');
  }

  get currentPage() {
    return this.bookForm.get('currentPage');
  }
}

