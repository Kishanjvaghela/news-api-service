import express, { Request, Response } from 'express';
import { searchArticles, getTopHeadlines } from '../services/newsService';
import { SearchParams, NewsCategory, SortBy } from '../types';

const router = express.Router();

router.get('/topHeadlines', async (req: Request, res: Response) => {
  try {
    const { lang, country, category, max, title, author } = req.query;

    const result = await getTopHeadlines({
      lang: lang as string,
      country: country as string,
      category: category as NewsCategory,
      max: max ? Number(max) : undefined,
      title: title as string,
      author: author as string
    });
    res.json(result);
  } catch (error) {
    console.error(error);
    
    if (error instanceof Error && error.message.includes('400')) {
      return res.status(400).json({ error: 'Bad request parameters' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/searchArticles', async (req: Request, res: Response) => {
  try {
    const { q, lang, country, max, in: searchIn, from, to, sortby, title, author } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }

    const searchParams: SearchParams = {
      q: q as string,
      lang: lang as string,
      country: country as string,
      max: max ? Number(max) : undefined,
      in: searchIn as string,
      from: from as string,
      to: to as string,
      sortby: sortby as SortBy,
      title: title as string,
      author: author as string
    };

    const result = await searchArticles(searchParams);
    res.json(result);
  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.message.includes('400')) {
      return res.status(400).json({ error: 'Bad request parameters' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;