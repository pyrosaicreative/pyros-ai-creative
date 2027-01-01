import { soundGenerationArticle } from './news/chatgpt-sound-generation';
import { magi25Article } from './news/magi-2-5-higgsfield';
import { seedWorldArticle } from './news/seedworld-1-0-preview';
import { unslothArticle } from './news/unsloth-creative-studio';

export type NewsBlock =
  | { type: 'paragraph'; text: string }
  | {
      type: 'list';
      items: {
        label?: string;
        text: string;
      }[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    }
  | { type: 'link'; text: string; url: string }
  | {
      type: 'relatedTutorial';
      title: string;
      description: string;
      youtubeVideoId: string;
      guideUrl: string;
      guideLabel: string;
    }
  | { type: 'subheading'; text: string };

export type NewsArticle = {
  slug: string;
  title: string;
  description: string;
  subtitle?: string;
  category: string;
  publishedAt: string; // ISO 8601 date
  updatedAt?: string;
  image?: string;
  imageAlt?: string;
  youtubeVideoId?: string;
  xPostId?: string;
  tags?: string[];
  author?: string;
  seoTitle?: string;

  content: {
    heading?: string;
    paragraphs?: string[];
    blocks?: NewsBlock[];
    image?: string;
    imageAlt?: string;
    caption?: string;
  }[];
  sources: {
    label: string;
    url: string;
  }[];
  published: boolean;
};

// Add verified, original articles here.
// Newest articles appear first automatically.
export const newsArticles: NewsArticle[] = [unslothArticle, seedWorldArticle, magi25Article, soundGenerationArticle];

export const publishedArticles = newsArticles
  .filter((article) => article.published)
  .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

export const newsCategories = [
  ...new Set(publishedArticles.map((article) => article.category.trim()).filter(Boolean)),
].sort((a, b) => a.localeCompare(b));

export function formatNewsDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
