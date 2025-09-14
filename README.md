# News Backend Service

Express.js API server for fetching news articles using GNews API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Add your GNews API key to .env
```

3. Start the server:
```bash
npm start
# or for development
npm run dev
```

## API Endpoints

### GET /news/topHeadlines
- **Query params**: lang, country, category, max (default 10), title, author
- **Example**: `/news/topHeadlines?country=us&max=5&title=tech`

### GET /news/searchArticles
- **Query params**: q (required), lang, country, max, in, from, to, sortby, title, author
- **Example**: `/news/searchArticles?q=technology&max=10&author=john`
