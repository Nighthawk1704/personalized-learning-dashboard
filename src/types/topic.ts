// src/types/topic.ts
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Topic {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  popularity: number;
  tags: string[];
  thumbnail?: string;
  prerequisites?: string[];
  learningObjectives?: string[];
}
