import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { Annotation } from '../../models/annotation.model';
import { Remark } from '../../models/remark.model';
import { AnnotationService } from '../../services/annotation.service';
import { RemarkService } from '../../services/remark.service';

type Entry = Annotation | Remark;
type EntryKind = 'annotation' | 'remark';
type EntryMode = 'list' | 'new' | 'view' | 'edit';

@Component({
  selector: 'app-annotations-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './annotations-page.component.html',
  styleUrl: './annotations-page.component.css'
})
export class AnnotationsPageComponent implements OnInit {
  entries = signal<Entry[]>([]);
  selectedEntry = signal<Entry | null>(null);
  kind = signal<EntryKind>('annotation');
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  mode = signal<EntryMode>('list');
  entryId = signal<string | null>(null);

  form!: FormGroup;

  constructor(
    private annotationService: AnnotationService,
    private remarkService: RemarkService,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      text: ['', [Validators.required, Validators.minLength(5)]],
      createdAt: ['']
    });
  }

  ngOnInit(): void {
    combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(() => this.syncState());
  }

  switchKind(kind: EntryKind): void {
    this.router.navigate(['/annotations'], {
      queryParams: { kind }
    });
  }

  loadEntries(): void {
    this.loading.set(true);
    this.error.set(null);
    this.getCurrentListRequest().subscribe({
      next: (data) => {
        this.entries.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(this.getLoadListErrorMessage());
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  syncState(): void {
    const kind = this.getKindFromRoute();
    this.kind.set(kind);

    const id = this.route.snapshot.paramMap.get('id');
    this.entryId.set(id);
    const routePath = this.route.snapshot.routeConfig?.path;

    if (id && routePath?.endsWith('/edit')) {
      this.mode.set('edit');
      this.loadEntry(id, true);
      return;
    }

    if (id) {
      this.mode.set('view');
      this.loadEntry(id, false);
      return;
    }

    if (routePath === 'new') {
      this.mode.set('new');
      this.selectedEntry.set(null);
      this.form.reset({ text: '', createdAt: '' });
      return;
    }

    this.mode.set('list');
    this.selectedEntry.set(null);
    this.form.reset({ text: '', createdAt: '' });
    this.loadEntries();
  }

  loadEntry(id: string, patchForm: boolean): void {
    this.error.set(null);
    this.getCurrentItemRequest(id).subscribe({
      next: (entry) => {
        this.selectedEntry.set(entry);
        if (patchForm) {
          this.form.patchValue({
            text: entry.text,
            createdAt: this.formatDateForInput(entry.createdAt)
          });
        }
      },
      error: (err) => {
        this.error.set(this.getLoadItemErrorMessage());
        console.error(err);
      }
    });
  }

  create(): void {
    this.router.navigate(['/annotations/new'], {
      queryParams: { kind: this.kind() }
    });
  }

  view(entry: Entry): void {
    this.router.navigate(['/annotations', entry.id], {
      queryParams: { kind: this.kind() }
    });
  }

  edit(entry: Entry): void {
    this.router.navigate(['/annotations', entry.id, 'edit'], {
      queryParams: { kind: this.kind() }
    });
  }

  cancelEdit(): void {
    this.backToList();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.error.set(null);

    const createdAt = this.normalizeCreatedAt(String(this.form.get('createdAt')?.value ?? ''));
    const payload = {
      text: String(this.form.get('text')?.value ?? ''),
      ...(createdAt ? { createdAt } : {})
    };
    const request = this.mode() === 'edit' && this.entryId()
      ? this.getCurrentUpdateRequest(this.entryId()!, payload)
      : this.getCurrentCreateRequest(payload);

    request.subscribe({
      next: (entry) => {
        this.saving.set(false);
        this.form.reset({ text: '', createdAt: '' });
        this.loadEntries();
        this.router.navigate(['/annotations', entry.id], {
          queryParams: { kind: this.kind() }
        });
      },
      error: (err) => {
        this.error.set(this.mode() === 'edit' ? this.getUpdateErrorMessage() : this.getCreateErrorMessage());
        this.saving.set(false);
        console.error(err);
      }
    });
  }

  backToList(): void {
    this.router.navigate(['/annotations'], {
      queryParams: { kind: this.kind() }
    });
  }

  pageTitle(): string {
    return this.kind() === 'remark' ? 'Remarks' : 'Anotações';
  }

  pageDescription(): string {
    return this.kind() === 'remark'
      ? 'Crie, visualize e edite remarks gerais.'
      : 'Crie, visualize e edite anotações gerais.';
  }

  listTitle(): string {
    return this.kind() === 'remark' ? 'Registros de Remarks' : 'Registros de Anotações';
  }

  countLabel(): string {
    return this.kind() === 'remark' ? 'remark(s)' : 'anotação(ões)';
  }

  emptyMessage(): string {
    return this.kind() === 'remark'
      ? 'Nenhum remark cadastrado ainda.'
      : 'Nenhuma anotação cadastrada ainda.';
  }

  viewTitle(): string {
    return this.kind() === 'remark' ? 'Visualizar remark' : 'Visualizar anotação';
  }

  formTitle(): string {
    return this.mode() === 'edit'
      ? (this.kind() === 'remark' ? 'Editar remark' : 'Editar anotação')
      : (this.kind() === 'remark' ? 'Nova remark' : 'Nova anotação');
  }

  createButtonLabel(): string {
    return this.kind() === 'remark' ? 'Nova remark' : 'Nova anotação';
  }

  private getKindFromRoute(): EntryKind {
    return this.route.snapshot.queryParamMap.get('kind') === 'remark' ? 'remark' : 'annotation';
  }

  private getCurrentListRequest(): Observable<Entry[]> {
    return this.kind() === 'remark'
      ? this.remarkService.getAllRemarks() as Observable<Entry[]>
      : this.annotationService.getAllAnnotations() as Observable<Entry[]>;
  }

  private getCurrentItemRequest(id: string): Observable<Entry> {
    return this.kind() === 'remark'
      ? this.remarkService.getRemarkById(id) as Observable<Entry>
      : this.annotationService.getAnnotationById(id) as Observable<Entry>;
  }

  private getCurrentCreateRequest(payload: { text: string; createdAt?: string }): Observable<Entry> {
    return this.kind() === 'remark'
      ? this.remarkService.createRemark(payload) as Observable<Entry>
      : this.annotationService.createAnnotation(payload) as Observable<Entry>;
  }

  private getCurrentUpdateRequest(id: string, payload: { text: string; createdAt?: string }): Observable<Entry> {
    return this.kind() === 'remark'
      ? this.remarkService.updateRemark(id, payload) as Observable<Entry>
      : this.annotationService.updateAnnotation(id, payload) as Observable<Entry>;
  }

  private getLoadListErrorMessage(): string {
    return this.kind() === 'remark'
      ? 'Erro ao carregar remarks'
      : 'Erro ao carregar anotações';
  }

  private getLoadItemErrorMessage(): string {
    return this.kind() === 'remark'
      ? 'Erro ao carregar remark'
      : 'Erro ao carregar anotação';
  }

  private getCreateErrorMessage(): string {
    return this.kind() === 'remark'
      ? 'Erro ao criar remark'
      : 'Erro ao criar anotação';
  }

  private getUpdateErrorMessage(): string {
    return this.kind() === 'remark'
      ? 'Erro ao atualizar remark'
      : 'Erro ao atualizar anotação';
  }

  private formatDateForInput(value: string): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '';
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  private normalizeCreatedAt(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) {
      return null;
    }

    return trimmed.length === 16 ? `${trimmed}:00` : trimmed;
  }
}
