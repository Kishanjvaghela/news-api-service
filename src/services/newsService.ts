import GNews from '@gnews-io/gnews-io-js';
import { NewsResponse, SearchParams } from '../types';
  
const gnews = new GNews(process.env.GNEWS_API_KEY || '');


export const searchArticles = async (params: SearchParams): Promise<NewsResponse> => {
  const { q, lang, country, max, in: searchIn, from, to, sortby } = params;
  
  const data = await gnews.search(q, { lang, country, max, in: searchIn, from, to, sortby });

  return {
    totalArticles: data.articles.length,
    articles: data.articles
  };
};