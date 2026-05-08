import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatbotQuestion } from '../../../core/models/chatbot.model';
import { ChatbotService } from '../../../core/services/chatbot.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-chatbot-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="row g-3">
      <div class="col-lg-7">
        <div class="content-card p-4">
          <h1 class="h4">Assistant intelligent</h1>
          <div class="chat-box my-3">
            @for (message of messages; track $index) {
              <div class="mb-3" [class.text-end]="message.me">
                <span class="badge rounded-pill" [class]="message.me ? 'text-bg-primary' : 'text-bg-light border text-dark'">{{ message.text }}</span>
              </div>
            }
          </div>
          <div class="input-group">
            <input class="form-control" [(ngModel)]="question" placeholder="Posez votre question...">
            <button class="btn btn-primary" (click)="ask()">Envoyer</button>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="content-card p-4">
          <h2 class="h5">FAQ</h2>
          @for (item of faq; track item.id) { <div class="border-bottom py-2"><strong>{{ item.question }}</strong><div class="small text-muted">{{ item.answer }}</div></div> }
          @if (auth.hasRole('ADMIN')) {
            <hr>
            <input class="form-control mb-2" [(ngModel)]="newQuestion" placeholder="Nouvelle question">
            <textarea class="form-control mb-2" [(ngModel)]="newAnswer" placeholder="Réponse"></textarea>
            <button class="btn btn-outline-primary" (click)="addFaq()">Ajouter FAQ</button>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`.chat-box { min-height: 320px; max-height: 420px; overflow: auto; background: #f8fafc; border-radius: .75rem; padding: 1rem; }`]
})
export class ChatbotPageComponent implements OnInit {
  faq: ChatbotQuestion[] = [];
  messages: { text: string; me: boolean }[] = [];
  question = '';
  newQuestion = '';
  newAnswer = '';
  constructor(private readonly service: ChatbotService, public readonly auth: AuthService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.service.findAll().subscribe((faq) => this.faq = faq); }
  ask(): void {
    if (!this.question.trim()) return;
    const q = this.question;
    this.messages.push({ text: q, me: true });
    this.question = '';
    this.service.ask(q).subscribe((answer) => this.messages.push({ text: answer.answer, me: false }));
  }
  addFaq(): void {
    if (!this.newQuestion || !this.newAnswer) return;
    this.service.create({ question: this.newQuestion, answer: this.newAnswer }).subscribe(() => { this.newQuestion = ''; this.newAnswer = ''; this.load(); });
  }
}
