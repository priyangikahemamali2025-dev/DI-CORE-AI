
export interface UserProfile {
  name: string;
  gender: string;
  avatar: string;
  language: 'ja' | 'en' | 'ko' | 'si';
  bio?: string;
}

export interface SpecializedAI {
  id: string;
  name: string;
  creator: string;
  personality: string;
  specialization: string;
  interactionStyle: string;
  avatar: string;
  isSystem?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  type?: 'text' | 'image' | 'file';
  fileData?: string;
}

export interface ChatSession {
  id: string;
  aiId: string;
  title: string;
  folder?: string;
  tags: string[]; // 'fav' will be used for favorites
  messages: ChatMessage[];
  updatedAt: number;
}

export interface SynthItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  prompt: string;
  timestamp: number;
  isFavorite: boolean;
  aspectRatio: string;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3';

// Added missing interfaces for ContactTab and ShareTab
export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  isOnline: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface SharedPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: 'text' | 'image' | 'video';
  content: string;
  likes: number;
  isFollowing: boolean;
  isMe?: boolean;
  comments: any[];
  timestamp: number;
}
