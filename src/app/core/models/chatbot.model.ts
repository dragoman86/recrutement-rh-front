export interface ChatbotQuestion {
  id?: number;
  question: string;
  answer: string;
  createdAt?: string;
}

export interface ChatbotAskRequest {
  question: string;
}
