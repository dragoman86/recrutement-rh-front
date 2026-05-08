import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CandidateProfile, CandidateProfileRequest } from '../models/candidate-profile.model';
import { handleApiError } from './api-error.util';

@Injectable({ providedIn: 'root' })
export class CandidateProfileService {
  private readonly baseUrl = `${environment.apiUrl}/candidate-profiles`;

  constructor(private readonly http: HttpClient) {}

  findAll() { return this.http.get<CandidateProfile[]>(this.baseUrl).pipe(catchError(handleApiError)); }
  findById(id: number) { return this.http.get<CandidateProfile>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  create(request: CandidateProfileRequest) { return this.http.post<CandidateProfile>(this.baseUrl, request).pipe(catchError(handleApiError)); }
  update(id: number, request: CandidateProfileRequest) { return this.http.put<CandidateProfile>(`${this.baseUrl}/${id}`, request).pipe(catchError(handleApiError)); }
  uploadCv(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<CandidateProfile>(`${this.baseUrl}/${id}/upload-cv`, formData).pipe(catchError(handleApiError));
  }
}
