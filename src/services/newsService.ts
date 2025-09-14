import GNews from '@gnews-io/gnews-io-js';
import { Article, NewsResponse, SearchParams, TopHeadlinesParams } from '../types';
import { getCachedOrFetch } from '../utils/cache';

const gnews = new GNews(process.env.GNEWS_API_KEY || '');

const filterArticles = (articles: Article[], titleFilter?: string, authorFilter?: string): Article[] => {
  return articles.filter(article => {
    const titleMatch = !titleFilter || article.title?.toLowerCase().includes(titleFilter.toLowerCase());
    const authorMatch = !authorFilter || article.source?.name?.toLowerCase().includes(authorFilter.toLowerCase());
    return titleMatch && authorMatch;
  });
};

export const getTopHeadlines = async (params: TopHeadlinesParams): Promise<NewsResponse> => {
  const { lang, country, category, max = 10, title, author } = params;
  const cacheKey = `headlines:${JSON.stringify({ lang, country, category, max })}`;

  const data = await getCachedOrFetch(cacheKey, async () => {
    const response = await gnews.topHeadlines({ lang, country, category, max });
    return response;
  });

  const filteredArticles = filterArticles(data.articles, title, author);

  return {
    totalArticles: filteredArticles.length,
    articles: filteredArticles
  };
};

export const searchArticles = async (params: SearchParams): Promise<NewsResponse> => {
  const { q, lang, country, max, in: searchIn, from, to, sortby, title, author } = params;
  const cacheKey = `search:${JSON.stringify({ q, lang, country, max, searchIn, from, to, sortby })}`;

  const data = await getCachedOrFetch(cacheKey, async () => {
    const response = await gnews.search(q, { lang, country, max, in: searchIn, from, to, sortby });
    return response;
  });

  const filteredArticles = filterArticles(data.articles, title, author);
  return {
    totalArticles: filteredArticles.length,
    articles: filteredArticles
  };
};