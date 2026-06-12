import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { AnnotationService } from '../../services/annotation.service';
import { Annotation } from '../../models/annotation.model';
import { Book } from '../../models/book.model';
import './book-detail.component.css';

interface DailyProgressEntry {
  date: Date;
  pagesRead: number;
  pageAtEnd: number;
}

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent implements OnInit {
  book = signal<Book | null>(null);
  annotations = signal<Annotation[]>([]);
  loading = signal(false);
  annotationLoading = signal(false);
  error = signal<string | null>(null);
  selectedTab = signal<'progress' | 'annotations'>('progress');
  bookId: string | null = null;

  pageForm!: FormGroup;
  quoteForm!: FormGroup;
  annotationForm!: FormGroup;
  showAddQuoteForm = signal(false);
  editingAnnotationId = signal<string | null>(null);
  dailyProgress = signal<DailyProgressEntry[]>([]);
  dailyProgressMax = signal(0);

  constructor(
    private bookService: BookService,
    private annotationService: AnnotationService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {
    this.initializeForms();
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.bookId = params['id'];
      if (this.bookId) {
        this.loadBook(this.bookId);
      }
    });
  }

  initializeForms(): void {
    this.pageForm = this.fb.group({
      currentPage: [0, [Validators.required, Validators.min(0)]]
    });

    this.quoteForm = this.fb.group({
      quote: ['', [Validators.required, Validators.minLength(5)]]
    });

    this.annotationForm = this.fb.group({
      text: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  loadBook(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.bookService.getBookById(id).subscribe({
      next: (data) => {
        this.book.set(data);
        this.pageForm.patchValue({ currentPage: data.currentPage });
        this.quoteForm.reset({ quote: '' });
        this.showAddQuoteForm.set(false);
        this.selectedTab.set('progress');
        this.resetAnnotationForm();
        this.loadAnnotations();
        this.updateDailyProgress(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar detalhes do livro');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  loadAnnotations(): void {
    this.annotationLoading.set(true);
    this.annotationService.getAllAnnotations().subscribe({
      next: (data) => {
        this.annotations.set(data);
        this.annotationLoading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar anotações');
        this.annotationLoading.set(false);
        console.error(err);
      }
    });
  }

  updatePage(): void {
    if (this.pageForm.invalid || !this.bookId) return;

    this.loading.set(true);
    this.error.set(null);

    const currentPage = this.pageForm.get('currentPage')?.value;
    this.bookService.updateCurrentPage(this.bookId, currentPage).subscribe({
      next: (updatedBook) => {
        this.book.set(updatedBook);
        this.updateDailyProgress(updatedBook);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao atualizar página');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  addQuote(): void {
    if (this.quoteForm.invalid || !this.bookId) return;

    this.loading.set(true);
    this.error.set(null);

    const quoteValue = this.quoteForm.get('quote')?.value;
    this.bookService.addQuote(this.bookId, { text: quoteValue }).subscribe({
      next: (updatedBook) => {
        this.book.set(updatedBook);
        this.quoteForm.reset();
        this.showAddQuoteForm.set(false);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao adicionar citação');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  submitAnnotation(): void {
    if (this.annotationForm.invalid) {
      this.annotationForm.markAllAsTouched();
      return;
    }

    this.annotationLoading.set(true);
    this.error.set(null);

    const text = this.annotationForm.get('text')?.value;
    const operation = this.editingAnnotationId()
      ? this.annotationService.updateAnnotation(this.editingAnnotationId()!, { text })
      : this.annotationService.createAnnotation({ text });

    operation.subscribe({
      next: () => {
        this.loadAnnotations();
        this.resetAnnotationForm();
        this.selectedTab.set('annotations');
      },
      error: (err) => {
        this.error.set(this.editingAnnotationId() ? 'Erro ao atualizar anotação' : 'Erro ao adicionar anotação');
        this.annotationLoading.set(false);
        console.error(err);
      }
    });
  }

  editAnnotation(annotation: Annotation): void {
    this.editingAnnotationId.set(annotation.id);
    this.annotationForm.patchValue({ text: annotation.text });
    this.selectedTab.set('annotations');
  }

  cancelAnnotationEdit(): void {
    this.resetAnnotationForm();
  }

  selectTab(tab: 'progress' | 'annotations'): void {
    this.selectedTab.set(tab);
  }

  resetAnnotationForm(): void {
    this.editingAnnotationId.set(null);
    this.annotationForm.reset({ text: '' });
  }

  editBook(): void {
    if (this.bookId) {
      this.router.navigate(['/books', this.bookId, 'edit']);
    }
  }

  backToList(): void {
    this.router.navigate(['/books']);
  }

  private updateDailyProgress(book: Book): void {
    const progress = book.readingProgress ?? [];
    if (progress.length === 0) {
      this.dailyProgress.set([]);
      this.dailyProgressMax.set(0);
      return;
    }

    const sorted = [...progress].sort((a, b) => {
      return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
    });

    const dailyMap = new Map<string, { date: Date; maxPage: number }>();

    for (const entry of sorted) {
      const date = new Date(entry.updatedAt);
      if (Number.isNaN(date.getTime())) {
        continue;
      }
      const key = this.getDateKey(date);
      const existing = dailyMap.get(key);
      if (!existing || entry.page > existing.maxPage) {
        dailyMap.set(key, { date, maxPage: entry.page });
      }
    }

    const dailyEntries = Array.from(dailyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, value]) => value);

    let previousMax = 0;
    const computed = dailyEntries.map((value) => {
      const pagesRead = Math.max(0, value.maxPage - previousMax);
      previousMax = Math.max(previousMax, value.maxPage);
      return {
        date: value.date,
        pagesRead,
        pageAtEnd: value.maxPage
      } as DailyProgressEntry;
    });

    const maxPagesRead = computed.reduce((max, entry) => Math.max(max, entry.pagesRead), 0);

    this.dailyProgress.set(computed);
    this.dailyProgressMax.set(maxPagesRead);
  }

  private getDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
