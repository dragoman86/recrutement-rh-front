import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChatbotQuestion } from '../models/chatbot.model';
import { handleApiError } from './api-error.util';

@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private readonly baseUrl = `${environment.apiUrl}/chatbot`;

  constructor(private readonly http: HttpClient) {}

  findAll() { return this.http.get<ChatbotQuestion[]>(`${this.baseUrl}/questions`).pipe(catchError(handleApiError)); }
  create(request: ChatbotQuestion) { return this.http.post<ChatbotQuestion>(`${this.baseUrl}/questions`, request).pipe(catchError(handleApiError)); }
  ask(question: string) { return this.http.post<ChatbotQuestion>(`${this.baseUrl}/ask`, { question }).pipe(catchError(handleApiError)); }
}
