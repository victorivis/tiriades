import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Milestone, CreateMilestoneRequest, UpdateMilestoneRequest } from '../models/milestone.model';

@Injectable({
  providedIn: 'root'
})
export class MilestoneService {
  private apiUrl = 'http://localhost:8080/milestones';

  constructor(private http: HttpClient) {}

  getTodayMilestone(): Observable<Milestone> {
    return this.http.get<Milestone>(`${this.apiUrl}/today`);
  }

  upsertTodayMilestone(milestone: CreateMilestoneRequest): Observable<Milestone> {
    return this.http.post<Milestone>(`${this.apiUrl}/today`, milestone);
  }

  getAllMilestones(): Observable<Milestone[]> {
    return this.http.get<Milestone[]>(this.apiUrl);
  }

  updateMilestone(id: string, milestone: UpdateMilestoneRequest): Observable<Milestone> {
    return this.http.put<Milestone>(`${this.apiUrl}/${id}`, milestone);
  }
}
