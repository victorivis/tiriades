import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MilestoneService } from '../../services/milestone.service';
import { Milestone, CreateMilestoneRequest } from '../../models/milestone.model';
import './daily-milestone.component.css';

@Component({
  selector: 'app-daily-milestone',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './daily-milestone.component.html',
  styleUrl: './daily-milestone.component.css'
})
export class DailyMilestoneComponent implements OnInit {
  milestone = signal<Milestone | null>(null);
  milestoneForm!: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  editMode = signal(false);

  constructor(
    private milestoneService: MilestoneService,
    private fb: FormBuilder
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadTodayMilestone();
  }

  initializeForm(): void {
    this.milestoneForm = this.fb.group({
      training: [''],
      medication: [''],
      competitiveProgramming: [0, [Validators.min(0), Validators.max(100)]],
      hobbies: [''],
      activities: ['']
    });
  }

  loadTodayMilestone(): void {
    this.loading.set(true);
    this.error.set(null);
    this.editMode.set(false);

    this.milestoneService.getTodayMilestone().subscribe({
      next: (data) => {
        this.milestone.set(data);
        this.populateForm(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Nenhum marco criado para hoje');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  populateForm(milestone: Milestone): void {
    this.milestoneForm.patchValue({
      training: milestone.training ? milestone.training.join(', ') : '',
      medication: milestone.medication ? milestone.medication.join(', ') : '',
      competitiveProgramming: milestone.competitiveProgramming || 0,
      hobbies: milestone.hobbies ? milestone.hobbies.join(', ') : '',
      activities: milestone.activities ? milestone.activities.join(', ') : ''
    });
  }

  enterEditMode(): void {
    this.editMode.set(true);
    this.error.set(null);
  }

  cancelEdit(): void {
    if (this.milestone()) {
      this.populateForm(this.milestone()!);
    }
    this.editMode.set(false);
  }

  saveMilestone(): void {
    if (this.milestoneForm.invalid) {
      this.error.set('Por favor, verifique os dados inseridos');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const formValue = this.milestoneForm.value;
    const request: CreateMilestoneRequest = {
      training: formValue.training ? formValue.training.split(',').map((t: string) => t.trim()).filter((t: string) => t) : [],
      medication: formValue.medication ? formValue.medication.split(',').map((m: string) => m.trim()).filter((m: string) => m) : [],
      competitiveProgramming: formValue.competitiveProgramming,
      hobbies: formValue.hobbies ? formValue.hobbies.split(',').map((h: string) => h.trim()).filter((h: string) => h) : [],
      activities: formValue.activities ? formValue.activities.split(',').map((a: string) => a.trim()).filter((a: string) => a) : []
    };

    this.milestoneService.upsertTodayMilestone(request).subscribe({
      next: (data) => {
        this.milestone.set(data);
        this.editMode.set(false);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao salvar marco do dia');
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}

