import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApplicationRequest, ApplicationStatus, RecruitmentApplication, ScoreResponse } from '../models/application.model';
import { handleApiError } from './api-error.util';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private readonly baseUrl = `${environment.apiUrl}/applications`;

  constructor(private readonly http: HttpClient) {}

  findAll() { return this.http.get<RecruitmentApplication[]>(this.baseUrl).pipe(catchError(handleApiError)); }
  findById(id: number) { return this.http.get<RecruitmentApplication>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  findByJobOffer(jobOfferId: number) { return this.http.get<RecruitmentApplication[]>(`${this.baseUrl}/job-offer/${jobOfferId}`).pipe(catchError(handleApiError)); }
  findByCandidate(candidateId: number) { return this.http.get<RecruitmentApplication[]>(`${this.baseUrl}/candidate/${candidateId}`).pipe(catchError(handleApiError)); }
  create(request: ApplicationRequest) { return this.http.post<RecruitmentApplication>(this.baseUrl, request).pipe(catchError(handleApiError)); }
  updateStatus(id: number, status: ApplicationStatus) { return this.http.patch<RecruitmentApplication>(`${this.baseUrl}/${id}/status?status=${status}`, {}).pipe(catchError(handleApiError)); }
  calculateScore(id: number) { return this.http.post<ScoreResponse>(`${this.baseUrl}/${id}/calculate-score`, {}).pipe(catchError(handleApiError)); }
}
