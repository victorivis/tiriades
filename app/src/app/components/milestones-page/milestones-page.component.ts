import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DailyMilestoneComponent } from '../daily-milestone/daily-milestone.component';
import { AllMilestonesComponent } from '../all-milestones/all-milestones.component';
import './milestones-page.component.css';

@Component({
  selector: 'app-milestones-page',
  standalone: true,
  imports: [CommonModule, DailyMilestoneComponent, AllMilestonesComponent],
  templateUrl: './milestones-page.component.html',
  styleUrl: './milestones-page.component.css'
})
export class MilestonesPageComponent {
  activeTab = signal<'today' | 'all'>('today');

  setTab(tab: 'today' | 'all'): void {
    this.activeTab.set(tab);
  }
}

