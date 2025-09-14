import GNews from '@gnews-io/gnews-io-js';
import { NewsResponse, SearchParams } from '../types';
import { getCachedOrFetch } from '../utils/cache';

const gnews = new GNews(process.env.GNEWS_API_KEY || '');


export const searchArticles = async (params: SearchParams): Promise<NewsResponse> => {
  const { q, lang, country, max, in: searchIn, from, to, sortby, title, author } = params;
  const cacheKey = `search:${JSON.stringify({ q, lang, country, max, searchIn, from, to, sortby })}`;

  const data = await getCachedOrFetch(cacheKey, async () => {
    const response = await gnews.search(q, { lang, country, max, in: searchIn, from, to, sortby });
    return response.articles;
  });

  // const filteredArticles = filterArticles(data, title, author);

  return {
    totalArticles: data.length,
    articles: data
  };
};