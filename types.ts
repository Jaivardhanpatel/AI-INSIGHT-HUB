
export enum NewsCategory {
  POLITICAL = 'Political',
  CORPORATE = 'Corporate',
  PERSONAL = 'Personal'
}

export type SubTopic = 
  | 'Machine Learning' 
  | 'Robotics' 
  | 'Ethics' 
  | 'Generative AI' 
  | 'Computer Vision' 
  | 'NLP' 
  | 'AI Regulation' 
  | 'Startups'
  | 'Hardware'
  | 'Funding'
  | 'EthicalAI';

export interface UserPreferences {
  name: string;
  interests: SubTopic[];
  tone: number; // 0-100 (Witty to Professional)
  depth: number; // 0-100 (Brief to Comprehensive)
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  fullContent: string;
  category: NewsCategory;
  date: string;
  source: string;
  url: string;
  type: 'article' | 'video' | 'podcast';
}

export interface GroundingSource {
  web?: {
    uri?: string;
    title?: string;
  };
  maps?: {
    uri?: string;
    title?: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  thinking?: string;
  sources?: GroundingSource[];
}