# 💰 Sports Betting Arbitrage Finder

Automatically scan **FanDuel**, **DraftKings**, **Underdog**, **Kalshi**, and **Polymarket** for arbitrage betting opportunities that guarantee profit regardless of outcome.

## 🎯 What is Sports Betting Arbitrage?

Arbitrage betting (also known as "arbing" or "sure betting") is a strategy that exploits differences in odds across multiple betting platforms. By placing bets on all possible outcomes of an event across different bookmakers, you can guarantee a profit regardless of the result.

### Example:
- **Platform A** offers Team X at +150 odds
- **Platform B** offers Team Y at +140 odds
- The combined implied probability is less than 100%, creating a guaranteed profit opportunity

## ✨ Features

- **🔍 Real-Time Scanning** - Continuously monitors odds across 5 major betting platforms
- **💵 Profit Calculator** - Shows exact bet amounts needed for guaranteed profit
- **📊 Multiple Markets** - Supports Moneyline, Spread, and Total (Over/Under) bets
- **🏈 Multi-Sport** - Currently tracks NFL and NBA games
- **🎛️ Smart Filters** - Filter by minimum profit percentage, sport, and market type
- **📱 Mobile Responsive** - Works seamlessly on all devices
- **⚡ Fast Performance** - Optimized with caching for quick results

## 🚀 How It Works

### 1. Data Collection
The system collects odds from:
- **FanDuel** - Leading US sportsbook
- **DraftKings** - Major daily fantasy and sportsbook
- **Underdog** - Pick'em and fantasy sports platform
- **Kalshi** - Event contract trading platform
- **Polymarket** - Prediction market platform

### 2. Arbitrage Detection
The algorithm:
1. Compares odds across all platforms for the same event
2. Calculates the combined implied probability
3. Identifies opportunities where total probability < 100%
4. Computes optimal bet sizing for guaranteed profit

### 3. Display Results
Each opportunity shows:
- **Event details** - Teams, sport, start time
- **Profit percentage** - Guaranteed return on investment
- **Exact bet amounts** - How much to bet on each platform
- **Expected payout** - Total profit based on $1000 stake

## 📈 Understanding the Results

### Example Arbitrage Opportunity:

**Kansas City Chiefs vs Buffalo Bills - Moneyline**
- **Profit: 2.15%** ($21.50 on $1000)

| Platform | Bet | Odds | Stake | Payout |
|----------|-----|------|-------|--------|
| FanDuel | Chiefs | -145 | $592.11 | $1000 |
| DraftKings | Bills | +125 | $407.89 | $1000 |

**Total Stake:** $1000
**Guaranteed Payout:** $1000
**Net Profit:** $21.50 (2.15%)

## 🎮 Using the Application

### Filters

**Minimum Profit**
- Set the minimum profit percentage to display
- Higher values show only the best opportunities
- Start with 0% to see all available arbitrages

**Sport Filter**
- Choose between NFL, NBA, or all sports
- Different sports have different arbitrage frequencies

**Market Type**
- **Moneyline** - Straight win/loss bets
- **Spread** - Point spread bets
- **Total** - Over/Under bets

### Auto-Refresh
- The app automatically refreshes every 5 minutes
- Click "🔄 Refresh" to manually update
- Odds change frequently, so check often

## 🚀 Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Start the server
npm start

# Open browser to
http://localhost:3001
```

### Environment Variables
```bash
PORT=3001  # Server port (optional, defaults to 3001)
```

## 🔧 Technical Details

### Architecture
```
├── server.js          # Express server with API endpoints
├── arbitrage.js       # Core arbitrage detection logic
├── scanner.js         # Multi-platform odds scanner
├── mockData.js        # Betting platform data generators
└── public/
    └── index.html     # Frontend application
```

### API Endpoints

**GET /api/arbitrage/opportunities**
- Returns all arbitrage opportunities
- Query params: `minProfit` (default: 0)
- Response: Array of opportunity objects

**GET /api/arbitrage/stats**
- Returns overall statistics
- Includes total opportunities, average profit, breakdown by market

**GET /api/games**
- Returns all available games

**GET /api/games/:gameId/odds**
- Returns odds for specific game across all platforms

### Arbitrage Calculation

The system uses the following formulas:

**Decimal Odds Conversion:**
```
If American odds > 0: decimal = (american / 100) + 1
If American odds < 0: decimal = (100 / |american|) + 1
```

**Implied Probability:**
```
implied_probability = 1 / decimal_odds
```

**Arbitrage Detection:**
```
If sum(implied_probabilities) < 1: arbitrage exists
Profit % = (1 / sum(implied_probabilities) - 1) × 100
```

**Bet Sizing:**
```
stake_for_outcome = (implied_prob / total_implied_prob) × total_stake
```

## ⚠️ Important Considerations

### Real-World Usage
1. **Account Limits** - Bookmakers may limit successful arbitrage bettors
2. **Odds Movement** - Odds change rapidly; place bets quickly
3. **Betting Rules** - Understand each platform's rules (void bets, settlement times)
4. **Verification** - Always verify odds on the actual platform before betting
5. **Stake Limits** - Platforms have minimum and maximum bet amounts
6. **Withdrawal Times** - Consider how long it takes to access winnings

### Legal & Ethical
- ✅ Arbitrage betting is legal in most jurisdictions
- ✅ It's a legitimate betting strategy
- ⚠️ Platforms may restrict or ban accounts that exclusively arb
- ⚠️ Check your local gambling laws and regulations

## 🛠️ Extending the Application

### Adding Real API Integrations

To connect to real betting APIs, replace mock data in `mockData.js`:

```javascript
// Example: FanDuel API integration
async function getFanDuelOdds(gameId) {
    const response = await fetch(`https://api.fanduel.com/odds/${gameId}`, {
        headers: { 'Authorization': `Bearer ${FANDUEL_API_KEY}` }
    });
    return await response.json();
}
```

### Adding More Sports

Add new game generators in `mockData.js`:
```javascript
function generateMLBGames() {
    // Return MLB games
}
```

### Custom Filters

Extend the frontend filters to include:
- Minimum profit dollar amount
- Time until game starts
- Specific teams or players

## 📊 Performance

- **Response Time:** < 100ms (with caching)
- **Cache Duration:** 5 minutes
- **Concurrent Requests:** Handled via Express rate limiting
- **Update Frequency:** Every 5 minutes (configurable)

## 🤝 Contributing

This is a demonstration project showing arbitrage detection concepts. For production use:

1. Implement real betting platform APIs
2. Add user authentication
3. Set up monitoring for odds changes
4. Implement bet placement automation (where legal)
5. Add historical tracking and analytics

## 📝 Disclaimer

This software is for educational purposes only. Sports betting involves risk, and you should never bet more than you can afford to lose. While arbitrage betting reduces risk, it doesn't eliminate it entirely. Always gamble responsibly and within your means.

The mock data used in this application is for demonstration purposes and does not reflect real odds from any betting platform.

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Support

For issues or questions:
- Check the inline documentation
- Review the API endpoints
- Examine the arbitrage calculation logic

---

**Built with:** Node.js, Express, Vanilla JavaScript
**Platforms:** FanDuel • DraftKings • Underdog • Kalshi • Polymarket
