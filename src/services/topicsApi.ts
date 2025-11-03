import { z } from 'zod';
import type { Topic } from '../types/topic';

const TopicSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.string(),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  estimatedMinutes: z.number().int().nonnegative(),
  popularity: z.number().min(0).max(100),
  tags: z.array(z.string()),
  thumbnail: z.string().optional(),
  prerequisites: z.array(z.string()).optional(),
  learningObjectives: z.array(z.string()).optional()
});

const TopicsSchema = z.array(TopicSchema);

export async function fetchTopics(signal?: AbortSignal): Promise<Topic[]> {
  await new Promise(r => setTimeout(r, 500)); // showcase skeleton
  const res = await fetch('/data/db.json', { signal });
  if (!res.ok) throw new Error(`Failed to fetch topics: ${res.status}`);
  const json = await res.json();
  const parsed = TopicsSchema.safeParse(json.topics ?? json);
  if (!parsed.success) {
    console.error(parsed.error);
    throw new Error('Invalid topics schema');
  }
  return parsed.data;
}

export async function fetchTopicById(id: string, signal?: AbortSignal) {
  const all = await fetchTopics(signal);
  return all.find(t => t.id === id) ?? null;
}
