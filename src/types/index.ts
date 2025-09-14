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

export interface SearchParams {
  q: string;
  lang?: string;
  country?: string;
  max?: number;
  in?: string;
  from?: string;
  to?: string;
  sortby?: 'relevance' | 'date' | 'publish-time';
  title?: string;
  author?: string;
}