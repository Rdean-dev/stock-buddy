# Stock Buddy — Project Notes

**Last updated:** December 15, 2026  
**Current milestone:** Completing the stock detail research experience.  
**Last completed feature:** Analyst Sentiment card.  
**Next feature:** Technical Pattern Signals.

## 1. Project Vision

Stock Buddy is a cross-platform, AI-powered stock research and educational application that combines market data, technical analysis, financial news, and analyst recommendations into an accessible research experience.

The application will allow users to monitor stocks, investigate company performance, identify technical patterns, understand market developments, and ask contextual research questions through a conversational AI assistant.

The goal is to build a functional, deployed application for an initial user while maintaining minimal recurring infrastructure and API costs.

## 2. Current Development Status

| Feature | Status |
|---|---|
| Application navigation | Implemented |
| Responsive desktop and mobile layouts | Implemented; ongoing refinement |
| Stock search | Implemented |
| Watchlist | Implemented |
| Watchlist persistence | Not started |
| Stock detail page | In progress |
| Company profile | Implemented |
| Historical candlestick chart | Implemented; data consistency pending |
| Candlestick Pattern Scanner | Implemented |
| Price Action Summary | Implemented |
| Recent News Summary | Implemented; output refinement pending |
| Analyst Sentiment | Implemented |
| Technical Pattern Signals | Next feature |
| Technical Analysis | Planned |
| AI Research Summary | Placeholder |
| Conversational AI Assistant | Planned |
| Dedicated News page | Planned |
| Daily Market Report | Planned |
| Backend caching | Not started |
| Database integration | Not started |
| Cloud deployment | Not started |

## 3. Where Development Currently Stands

The stock detail page is the primary development focus.

The page currently includes company information, stock price and daily change, historical candlestick charts, price action summaries, recent news summaries, and analyst sentiment.

The Analyst Sentiment card was completed during the December 15 development session.

### Most Recently Completed: Analyst Sentiment

- Implemented weighted analyst consensus.
- Replaced frequency-based classification with a weighted average.
- Added dynamic consensus labels and colors.
- Implemented a proportional recommendation distribution bar.
- Added individual recommendation counts and percentages.
- Reused the existing Marker component.
- Added empty-state handling and division-by-zero protection.
- Refined card typography, spacing, alignment, and distribution bar styling.

Consensus is calculated using recommendation weights from 1 (Strong Sell) to 5 (Strong Buy).

The weighted sum is divided by the total number of recommendations and classified using the following thresholds:

| Minimum score | Consensus |
|---|---|
| 4.5 | Strong Buy |
| 3.5 | Buy |
| 2.5 | Hold |
| 1.5 | Sell |
| 1.0 | Strong Sell |

The distribution remains visible because the weighted consensus can conceal disagreement among analysts.

Desktop rendering has been observed. Final mobile and edge-case verification remains outstanding.

### Next Development Task: Technical Pattern Signals

Populate the empty Technical Pattern Signals card on the stock detail page.

The Pattern Scanner already contains candlestick pattern detection algorithms. The new feature should reuse this functionality rather than introduce a separate detection implementation.

Decisions required before implementation:

- Appropriate historical lookback period.
- Which detected patterns should be displayed.
- How to communicate pattern direction and occurrence dates.
- How to prioritize recent or relevant patterns.
- How to share detection logic between the Pattern Scanner, stock detail page, and future AI assistant.
- Whether to migrate detection to the backend during this milestone.

The card should provide a concise overview rather than duplicate the full Pattern Scanner experience.

## 4. Running the Project

### Frontend

From the project root:

`npx expo start`

### Backend

From the `server/` directory:

`npm run dev`

### Local Development Addresses

- Frontend: http://localhost:8081
- Backend: http://localhost:3000

Physical-device testing requires a network-accessible backend address.

The frontend and backend maintain separate package configurations and dependencies.

## 5. Technology Stack and Architecture

### Frontend

- React Native
- Expo Router
- TypeScript
- TanStack Query
- React Native Paper
- React Native Wagmi Charts
- React Native SVG

### Backend

- Node.js
- Express
- TypeScript
- Zod
- OpenRouter

### Planned Infrastructure

- PostgreSQL
- Backend caching
- Cloud hosting

### Backend Architecture

Frontend → Express Router → Controller → Service → External Provider

Controllers validate incoming requests. Services handle business logic, provider communication, calculations, and AI integration.

Middleware handles CORS and centralized error handling.

Backend source files reside under `server/src`.

NodeNext module resolution requires explicit `.js` extensions for local imports.

Frontend and backend implementations remain separate. Shared types may be introduced when necessary.

### Architectural Direction

The backend will gradually become responsible for market data retrieval, normalization, financial calculations, technical analysis, caching, and AI orchestration.

The frontend will primarily handle rendering, navigation, user interaction, chart presentation, and server-state management.

## 6. Market Data Providers

| Provider | Current responsibility |
|---|---|
| Alpha Vantage | Historical daily OHLCV |
| Twelve Data | Symbol search and market status |
| Financial Modeling Prep | Company profiles |
| Finnhub | Company news and analyst recommendations |
| OpenRouter | AI generation |

### Historical Data Limitation

Alpha Vantage's compact daily historical response is limited to 100 candles. This is insufficient for calculating a 200-day moving average and supporting longer historical analysis.

Twelve Data is being considered as a replacement historical data provider.

Before migrating:

- Verify historical data availability on the existing free plan.
- Test retrieval of 300–500 daily candles.
- Review API credit consumption.
- Confirm price adjustment conventions.
- Normalize the response into the application's candle structure.

No historical provider migration has been completed.

## 7. Existing Feature Implementation Notes

### Watchlist

The watchlist supports stock information, daily price changes, volume, and seven-day trends.

Desktop and mobile layouts have been refined.

A custom SVG sparkline was developed to display compact historical price trends.

Remaining work:

- Persistent watchlists.
- Consistent loading and error states.
- Backend market data integration where appropriate.

### Charts

StockChart is the shared candlestick chart component.

It manages:

- Candle rendering.
- Axes.
- Crosshair and tooltip interaction.
- OHLC inspection.
- Date controls.
- Configurable chart height.

PatternStockChart composes StockChart with pattern annotations and legends.

Historical chart and research summary data sources still require consistency verification.

### Pattern Scanner

Existing detection algorithms include:

- Doji.
- Hammer and Inverted Hammer.
- Hanging Man and Shooting Star.
- Bullish and Bearish Engulfing.
- Morning and Evening Star.
- Bullish and Bearish Harami.
- Piercing Line and Dark Cloud Cover.
- Three White Soldiers and Three Black Crows.

Detection currently exists on the frontend.

The long-term plan is to migrate detection into reusable backend functions that can support the Pattern Scanner, stock detail page, and AI assistant.

### Price Action Summary

The backend calculates daily market metrics and submits them to OpenRouter for a concise natural-language recap.

Endpoint:

`GET /api/price-action-summary/:symbol`

Calculated metrics include:

- Daily price change and percentage.
- Volume change percentage.
- Current and previous session ranges.
- Closing position within the session range.
- Session dates and OHLCV values.

Backend normalized candles use newest-first ordering. Frontend chart data uses chronological ordering.

Zero denominators produce unavailable percentage values.

The summary should contain two concise sentences grounded in calculated data, without unsupported explanations or predictions.

Remaining work:

- Ensure calculations use completed trading sessions.
- Validate incoming market data.
- Return structured session-date metadata.
- Add AI response validation and request timeouts.
- Cache summaries.
- Ensure consistency with chart data.

Deterministic text generation may eventually replace predictable daily recaps to reserve AI requests for more complex research.

### Recent News Summary

Uses Finnhub company news and OpenRouter.

Current implementation:

- Retrieves a default seven-day news window.
- Extracts article headlines and summaries.
- Filters empty summaries.
- Generates an overview and individual developments.
- Displays the result on the stock detail page.

Known issue: generated responses can exceed the intended number of updates.

Remaining work:

- Enforce output structure and length.
- Consolidate overlapping coverage.
- Add source links and timestamps.
- Improve response validation.
- Cache generated summaries.

### Server-State Management

TanStack Query currently manages:

- Price Action Summary.
- Recent News Summary.
- Analyst Recommendations.

Historical stock data and company profiles still require migration from manual effects to independent queries.

Review query freshness, retries, error propagation, and refetch behavior to preserve API quotas.

## 8. Planned Technical Analysis Feature

The stock detail page will provide a technical overview covering trend, momentum, volatility, and trading activity.

### Selected Indicators

| Indicator | Purpose |
|---|---|
| SMA 20 | Short-term trend |
| SMA 50 | Medium-term trend |
| SMA 200 | Long-term trend |
| RSI (14) | Momentum |
| MACD (12, 26, 9) | Trend momentum |
| ATR (14) | Volatility |
| Relative Volume (20) | Relative trading activity |

### Implementation Decisions

- Calculate indicators locally in the backend.
- Evaluate established calculation libraries.
- Avoid additional indicator API requests.
- Retrieve sufficient historical data, targeting 300–500 daily candles.
- Keep calculations independent of the selected chart date range.
- Share results with the conversational AI assistant.
- Handle insufficient data explicitly.

### Planned Interface

- Overall technical outlook.
- Moving average comparisons.
- Momentum indicators.
- Volatility measurements.
- Relative volume.
- Expandable indicator details.

Volatility and volume should provide context rather than automatically produce bullish or bearish classifications.

### Outstanding Decisions

- Historical data provider.
- Calculation library.
- Technical outlook classification methodology.
- Historical data caching strategy.

Support and resistance detection and chart indicator overlays are potential later enhancements.

## 9. Planned Conversational AI Assistant

The conversational assistant will be a central feature of Stock Buddy, extending the application beyond static AI-generated summaries.

Users will be able to investigate stocks through natural-language questions grounded in actual application data.

### Planned User Experience

- Dedicated AI Assistant page.
- Ability to initiate stock-specific conversations from Stock Detail.
- Conversation history.
- Follow-up questions.
- Research across individual stocks and watchlists.
- Data dates and source attribution.

### Research Capabilities

The assistant will eventually access:

- Historical market data.
- Company profiles.
- Price action metrics.
- Recent news.
- Analyst recommendations.
- Candlestick patterns.
- Technical indicators.
- Multi-stock comparisons.

### Proposed Architecture

Chat UI → Express Chat Endpoint → AI Assistant Service → Research Services → Grounded Response

The assistant will reuse existing backend services through tool calling and contextual data retrieval.

Financial calculations will remain deterministic. AI will interpret and communicate results rather than invent indicator values or financial metrics.

### Development Phases

1. Basic chat interface and backend endpoint.
2. Conversation history and context management.
3. Stock-specific conversations.
4. Tool calling and research service integration.
5. Multi-stock and watchlist research.
6. Streaming responses.
7. Reliability, validation, and usage controls.

Important considerations include context size, data freshness, API quotas, AI costs, tool validation, and unsupported claims.

## 10. Other Planned Features

### Dedicated News Page

- Individual company and market news articles.
- Source links and publication dates.
- Watchlist-related news.
- AI-generated themes and summaries.

### Daily Market Report

Provide a broader overview of market developments and relevant stock activity.

The report's data sources, scope, and presentation remain undecided.

### Persistence

PostgreSQL is planned for:

- Saved watchlists.
- User preferences.
- Conversation history where appropriate.
- Future user accounts and saved research.

### Deployment

Deploy the Express backend to cloud hosting once the core local experience is stable.

Requirements include:

- Environment-specific API configuration.
- Secure server-side credentials.
- HTTPS.
- Production CORS configuration.
- Request rate limiting.
- Appropriate authentication and access controls.
- Provider failure and quota testing.

Hosting provider selection remains open.

## 11. Technical Debt and Outstanding Issues

| Issue | Status |
|---|---|
| Historical data coverage | Provider evaluation required |
| Chart and summary data consistency | Verification required |
| Completed-session selection | Not implemented |
| Backend market data centralization | Incomplete |
| Pattern detection backend migration | Pending |
| Historical/profile TanStack Query migration | Pending |
| News summary output constraints | Needs refinement |
| Backend caching | Not implemented |
| Provider quota management | Pending |
| AI response validation and timeouts | Pending |
| React useAnimations DOM warning | Unresolved |
| Temporary debug logging | Cleanup required |
| Native chart verification | Pending |
| Analyst Sentiment mobile and edge-case testing | Pending |

## 12. Forward Development Roadmap

### Phase 1 — Complete the Stock Detail Experience

Current phase.

- [x] Price Action Summary.
- [x] Recent News Summary.
- [x] Analyst Sentiment.
- [ ] Technical Pattern Signals.
- [ ] Review data consistency.
- [ ] Refine news summary output.
- [ ] Verify responsive layouts and unavailable-data states.

### Phase 2 — Conversational AI Foundation

- [ ] Create dedicated assistant page.
- [ ] Implement backend chat endpoint.
- [ ] Establish message handling.
- [ ] Implement conversation history.
- [ ] Support stock-specific conversations.

### Phase 3 — Market Data and Technical Analysis

- [ ] Resolve historical data limitations.
- [ ] Centralize market data services.
- [ ] Introduce backend caching.
- [ ] Complete pattern detection backend migration.
- [ ] Implement technical indicator calculations.
- [ ] Build Technical Analysis interface.

### Phase 4 — Advanced AI Research

- [ ] Connect existing research services through tool calling.
- [ ] Support technical analysis questions.
- [ ] Introduce multi-stock comparisons.
- [ ] Support watchlist-aware research.
- [ ] Implement streaming and reliability controls.

### Phase 5 — News and Market Reporting

- [ ] Build dedicated News page.
- [ ] Add source-linked articles.
- [ ] Introduce watchlist news.
- [ ] Develop Daily Market Report.

### Phase 6 — Persistence and Deployment

- [ ] Implement PostgreSQL persistence.
- [ ] Configure production infrastructure.
- [ ] Deploy application.
- [ ] Validate initial user experience.
- [ ] Refine reliability and performance.

## 13. Next Session Starting Point

**Resume with Technical Pattern Signals.**

1. Run
Before you stop — December 16, 2026
Completed
- Defined Twelve Data time-series response types.
- Updated the historical data request to use Twelve Data.
- Established a default output size of 500 candles with an optional override.
- Corrected the API URL and return type.
- Began refactoring frontend and backend normalization utilities.
Current state
- Historical data migration is incomplete.
- TypeScript errors remain unresolved.
- The backend stock data service exists, but there is no confirmed standalone historical data endpoint.
- Technical indicator calculations have not been implemented.
Next session
1. Resolve the remaining TypeScript errors.
2. Verify historical data retrieval and normalization.
3. Check affected consumers for compatibility with the new data structure.
4. Establish the historical data endpoint and connect the frontend service to it.
5. Verify existing functionality before implementing technical indicators.
Architecture decisions
- Avoid duplicate external API requests for historical data.
- Normalize provider-specific data into a standardized candle structure.
- Preserve newest-first ordering in the backend for now.
- Implement technical indicators as pure calculation functions.
- Keep financial calculations separate from UI rendering.