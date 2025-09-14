import express from 'express';
import 'dotenv/config';
import newsRoutes from './routes/news';

const app = express();
const port = 3000;

app.use('/news', newsRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});