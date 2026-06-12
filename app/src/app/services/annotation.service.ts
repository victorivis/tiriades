import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Annotation, AnnotationRequest } from '../models/annotation.model';

@Injectable({
  providedIn: 'root'
})
export class AnnotationService {
  private apiUrl = 'http://localhost:8080/annotations';

  constructor(private http: HttpClient) {}

  getAllAnnotations(): Observable<Annotation[]> {
    return this.http.get<Annotation[]>(this.apiUrl);
  }

  getAnnotationById(id: string): Observable<Annotation> {
    return this.http.get<Annotation>(`${this.apiUrl}/${id}`);
  }

  createAnnotation(annotation: AnnotationRequest): Observable<Annotation> {
    return this.http.post<Annotation>(this.apiUrl, annotation);
  }

  updateAnnotation(id: string, annotation: AnnotationRequest): Observable<Annotation> {
    return this.http.put<Annotation>(`${this.apiUrl}/${id}`, annotation);
  }
}

