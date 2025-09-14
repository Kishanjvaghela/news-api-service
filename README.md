# News API Service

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

## Scripts

- `npm run dev` - Development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

## API Endpoints

### GET /news/searchArticles
Search for news articles.

**Query Parameters:**
- `q` (required) - Search query
- `lang` - Language code (e.g., 'en', 'es')
- `country` - Country code (e.g., 'us', 'uk')
- `max` - Max articles (default: 10)
- `sortby` - Sort by: 'relevance', 'date', 'publish-time'
- `from` - Start date (YYYY-MM-DD)
- `to` - End date (YYYY-MM-DD)
- `in` - Search in: 'title', 'description', 'content'

**Example:**
```
GET /news/searchArticles?q=technology&country=us&max=5&sortby=date
```

### GET /news/topHeadlines
Get top headlines.

**Query Parameters:**
- `lang` - Language code
- `country` - Country code
- `category` - News category
- `max` - Max articles (default: 10)

**Example:**
```
GET /news/topHeadlines?country=us&category=technology&max=10
```

## Response Format

```json
{
  "totalArticles": 5,
  "articles": [
    {
      "title": "Article Title",
      "author": "Author Name",
      "description": "Article description",
      "url": "https://example.com/article",
      "image": "https://example.com/image.jpg",
      "publishedAt": "2023-12-01T10:00:00Z",
      "source": {
        "name": "Source Name",
        "url": "https://source.com"
      }
    }
  ]
}
```