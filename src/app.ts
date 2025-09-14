import express from 'express';
import 'dotenv/config';
import newsRoutes from './routes/news';

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/news', newsRoutes);

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});