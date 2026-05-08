import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { JobOffer, JobOfferRequest } from '../models/job-offer.model';
import { handleApiError } from './api-error.util';

@Injectable({ providedIn: 'root' })
export class JobOfferService {
  private readonly baseUrl = `${environment.apiUrl}/job-offers`;

  constructor(private readonly http: HttpClient) {}

  findAll() { return this.http.get<JobOffer[]>(this.baseUrl).pipe(catchError(handleApiError)); }
  findPublished() { return this.http.get<JobOffer[]>(`${this.baseUrl}/published`).pipe(catchError(handleApiError)); }
  findById(id: number) { return this.http.get<JobOffer>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  create(request: JobOfferRequest) { return this.http.post<JobOffer>(this.baseUrl, request).pipe(catchError(handleApiError)); }
  update(id: number, request: JobOfferRequest) { return this.http.put<JobOffer>(`${this.baseUrl}/${id}`, request).pipe(catchError(handleApiError)); }
  delete(id: number) { return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  publish(id: number) { return this.http.patch<JobOffer>(`${this.baseUrl}/${id}/publish`, {}).pipe(catchError(handleApiError)); }
  unpublish(id: number) { return this.http.patch<JobOffer>(`${this.baseUrl}/${id}/unpublish`, {}).pipe(catchError(handleApiError)); }
}
