export interface Article {
  title: string;
  author?: string;
  description?: string;
  url: string;
  image?: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

export interface NewsResponse {
  totalArticles: number;
  articles: Article[];
}

export type SortBy =
  | 'relevance'
  | 'date'
  | 'publish-time'

export interface SearchParams {
  q: string;
  lang?: string;
  country?: string;
  max?: number;
  in?: string;
  from?: string;
  to?: string;
  sortby?: SortBy;
  title?: string;
  author?: string;
}

export type NewsCategory =
  | 'general'
  | 'world'
  | 'nation'
  | 'business'
  | 'technology'
  | 'entertainment'
  | 'sports'
  | 'science'
  | 'health';

export interface TopHeadlinesParams {
  lang?: string;
  country?: string;
  category?: NewsCategory;
  max?: number;
  title?: string;
  author?: string;
}