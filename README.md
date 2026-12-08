# Stock Buddy — AI Stock Watchlist Assistant

Stock Buddy is a cross-platform stock research application that combines market data, technical analysis, and AI-generated research summaries within a unified research experience.

Built with React Native, TypeScript, Expo, and Node.js, the application helps users explore stock performance, identify candlestick patterns, and better understand financial market information.

> **Status:** In active development. Core stock research tools, technical pattern scanning, backend services, and AI-generated summaries have been implemented. Additional research and conversational AI features are under development or planned.


## Current Features

### Watchlist
- Stock price and daily performance tracking
- Stock search and navigation
- Sortable stock information
- Price trend visualizations
- Responsive desktop and mobile layouts

### Stock Research Dashboard
- Company profiles and market information
- Interactive historical candlestick charts
- Date-range controls and OHLC inspection
- AI-generated price action summaries
- AI-generated recent news summaries
- Analyst recommendation visualizations

### Technical Pattern Scanner
- Historical market-data normalization
- Custom date-range filtering
- Modular candlestick pattern-recognition algorithms
- Selectable technical patterns
- Interactive chart annotations and pattern legends

### AI-Assisted Research
- LLM integration through OpenRouter
- Price action summaries grounded in calculated market metrics
- Recent news summaries generated from financial news articles
- Backend services responsible for preparing data and communicating with the LLM

## Application Architecture

The application uses a separate frontend and backend architecture.

**Frontend**
- React Native and Expo
- TypeScript
- Expo Router for navigation
- TanStack Query for server-state management across research summary requests
- Reusable UI and chart components
- Responsive layouts for mobile and web

**Backend**
- Node.js and Express
- TypeScript
- REST API endpoints
- Separated routing, controller, and service layers
- Request validation and error handling
- Market-data processing and financial metric calculations
- External API and LLM integrations

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React Native, TypeScript, Expo |
| Navigation | Expo Router |
| Server State | TanStack Query |
| Backend | Node.js, Express, TypeScript |
| Data Visualization | react-native-wagmi-charts, react-native-svg |
| Market Data | Alpha Vantage, Financial Modeling Prep, Twelve Data, Finnhub |
| AI Integration | OpenRouter |
| Version Control | Git, GitHub |

## Running the Project

### Frontend

From the project root:

```bash
npm install
npx expo start
```

### Backend

From a separate terminal:

```bash
cd server
npm install
npm run dev
```

External API credentials and environment configuration are required for market-data and AI-powered features.

## Roadmap

- Expand backend market-data services
- Complete technical pattern signals within the stock research dashboard
- Develop dedicated news and market reporting features
- Implement persistent watchlist storage
- Introduce conversational AI research assistance
- Expand automated testing and response validation
- Improve caching and API request efficiency
- Deploy the application and backend services

## About the Project

Stock Buddy is an independent software engineering project exploring cross-platform application development, backend architecture, financial data processing, technical analysis, and practical AI integration.

The project emphasizes maintainable code, reusable components, separation of concerns, and iterative development.

Stock Buddy is intended for educational and research purposes, not financial advice.

## Application Preview


### Watchlist

Track stock prices, daily performance, trading volume,
and seven-day price trends.

![Watchlist](docs/screenshots/watchlist.png)

### Stock Research Dashboard

Explore company information and historical price data
through interactive candlestick charts.

![Stock Details](docs/screenshots/stock-detail.png)

### Technical Pattern Scanner

Configure date ranges and select candlestick patterns
to detect within historical market data.

![Scanner Settings](docs/screenshots/scanner-settings.png)

Review detected patterns through chart annotations,
match counts, and occurrence dates.

![Pattern Results](docs/screenshots/pattern-results.png)

### AI-Assisted Research

Explore AI-generated news summaries and analyst
recommendation distributions.

![AI Research](docs/screenshots/ai-research.png)

### Mobile Experience

Stock Buddy supports mobile and web platforms through
a shared React Native and Expo codebase, with layouts
adapted to different screen sizes.

<img src="docs/screenshots/mobile-watchlist.png"
     alt="Stock Buddy Mobile Watchlist"
     width="300" />

