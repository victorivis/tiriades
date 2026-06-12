import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Remark, RemarkRequest } from '../models/remark.model';

@Injectable({
  providedIn: 'root'
})
export class RemarkService {
  private apiUrl = 'http://localhost:8080/remarks';

  constructor(private http: HttpClient) {}

  getAllRemarks(): Observable<Remark[]> {
    return this.http.get<Remark[]>(this.apiUrl);
  }

  getRemarkById(id: string): Observable<Remark> {
    return this.http.get<Remark>(`${this.apiUrl}/${id}`);
  }

  createRemark(remark: RemarkRequest): Observable<Remark> {
    return this.http.post<Remark>(this.apiUrl, remark);
  }

  updateRemark(id: string, remark: RemarkRequest): Observable<Remark> {
    return this.http.put<Remark>(`${this.apiUrl}/${id}`, remark);
  }
}

