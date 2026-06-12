import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MilestoneService } from '../../services/milestone.service';
import { Milestone, UpdateMilestoneRequest } from '../../models/milestone.model';
import './all-milestones.component.css';

@Component({
  selector: 'app-all-milestones',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './all-milestones.component.html',
  styleUrl: './all-milestones.component.css'
})
export class AllMilestonesComponent implements OnInit {
  milestones = signal<Milestone[]>([]);
  selected = signal<Milestone | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);
  editForm!: FormGroup;

  constructor(
    private milestoneService: MilestoneService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      dateTime: ['', [Validators.required]],
      training: [''],
      medication: [''],
      competitiveProgramming: [0, [Validators.min(0), Validators.max(100)]],
      hobbies: [''],
      activities: ['']
    });
  }

  ngOnInit(): void {
    this.loadMilestones();
  }

  loadMilestones(): void {
    this.loading.set(true);
    this.error.set(null);

    this.milestoneService.getAllMilestones().subscribe({
      next: (data) => {
        this.milestones.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar marcos');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  selectMilestone(milestone: Milestone): void {
    this.selected.set(milestone);
    this.editForm.patchValue({
      dateTime: this.toDateTimeInput(milestone),
      training: milestone.training ? milestone.training.join(', ') : '',
      medication: milestone.medication ? milestone.medication.join(', ') : '',
      competitiveProgramming: milestone.competitiveProgramming || 0,
      hobbies: milestone.hobbies ? milestone.hobbies.join(', ') : '',
      activities: milestone.activities ? milestone.activities.join(', ') : ''
    });
  }

  cancelEdit(): void {
    this.selected.set(null);
    this.editForm.reset({
      dateTime: '',
      training: '',
      medication: '',
      competitiveProgramming: 0,
      hobbies: '',
      activities: ''
    });
  }

  save(): void {
    if (!this.selected() || this.editForm.invalid) {
      this.error.set('Verifique os dados antes de salvar');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const formValue = this.editForm.value;
    const request: UpdateMilestoneRequest = {
      dateTime: formValue.dateTime || undefined,
      training: this.parseList(formValue.training),
      medication: this.parseList(formValue.medication),
      competitiveProgramming: formValue.competitiveProgramming ?? 0,
      hobbies: this.parseList(formValue.hobbies),
      activities: this.parseList(formValue.activities)
    };

    this.milestoneService.updateMilestone(this.selected()!.id, request).subscribe({
      next: (data) => {
        this.milestones.set(
          this.milestones().map((item) => (item.id === data.id ? data : item))
        );
        this.selected.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao salvar marco');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  private parseList(value: string | null | undefined): string[] {
    if (!value) {
      return [];
    }

    return value
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  private toDateTimeInput(milestone: Milestone): string {
    if (milestone.dateTime) {
      return milestone.dateTime.length >= 16 ? milestone.dateTime.slice(0, 16) : milestone.dateTime;
    }

    if (milestone.date) {
      return `${milestone.date}T00:00`;
    }

    return '';
  }
}

