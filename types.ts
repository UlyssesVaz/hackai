export interface Card {
  card_id: string;
  nickname: string;
}

export interface User {
  user_id: string;
  name: string;
  goal: string;
  cards: Card[];
}

export interface BenefitMatch {
  card_id: string;
  benefit_id: string;
  title: string;
  score: number;
  reason: string;
  action: string;
}

export enum ChatRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system',
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text?: string;
  recommendation?: BenefitMatch;
  isLoading?: boolean;
}