import express, { Request, Response } from 'express';

const router = express.Router();

router.get('/topHeadlines', async (req: Request, res: Response) => {
  res.json({
    data: "topHeadlines called"
  });
});

router.get('/searchArticles', async (req: Request, res: Response) => {
  res.json({
    data: "searchArticles called"
  });
});

export default router;