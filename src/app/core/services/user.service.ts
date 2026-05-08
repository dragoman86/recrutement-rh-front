import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, UserRequest } from '../models/user.model';
import { handleApiError } from './api-error.util';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly baseUrl = `${environment.apiUrl}/users`;

  constructor(private readonly http: HttpClient) {}

  findAll() { return this.http.get<User[]>(this.baseUrl).pipe(catchError(handleApiError)); }
  findById(id: number) { return this.http.get<User>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  create(request: UserRequest) { return this.http.post<User>(this.baseUrl, request).pipe(catchError(handleApiError)); }
  update(id: number, request: UserRequest) { return this.http.put<User>(`${this.baseUrl}/${id}`, request).pipe(catchError(handleApiError)); }
  delete(id: number) { return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(catchError(handleApiError)); }
  enable(id: number) { return this.http.patch<User>(`${this.baseUrl}/${id}/enable`, {}).pipe(catchError(handleApiError)); }
  disable(id: number) { return this.http.patch<User>(`${this.baseUrl}/${id}/disable`, {}).pipe(catchError(handleApiError)); }
}
