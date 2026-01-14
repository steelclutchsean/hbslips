// Arbitrage Scanner
// Scans all betting platforms for arbitrage opportunities

const mockData = require('./mockData');
const arbitrage = require('./arbitrage');

/**
 * Parse team names from event string
 * @param {string} event - Event string (e.g., "Team A vs Team B")
 * @returns {Object} { team1, team2 }
 */
function parseEventTeams(event) {
    const parts = event.split(' vs ');
    return {
        team1: parts[0] ? parts[0].trim() : 'Team 1',
        team2: parts[1] ? parts[1].trim() : 'Team 2'
    };
}

/**
 * Scan moneyline markets for arbitrage
 * @param {Object} game - Game information
 * @param {Object} allOdds - Odds from all platforms
 * @returns {Array} Array of arbitrage opportunities
 */
function scanMoneyline(game, allOdds) {
    const opportunities = [];
    const platforms = ['fanduel', 'draftkings', 'underdog', 'kalshi', 'polymarket'];
    const teams = parseEventTeams(game.event);

    // Collect all team1 odds
    const team1Odds = [];
    const team2Odds = [];

    platforms.forEach(platform => {
        const platformOdds = allOdds[platform];
        if (platformOdds && platformOdds.moneyline) {
            team1Odds.push({
                platform: platform,
                odds: platformOdds.moneyline.team1,
                side: teams.team1
            });
            team2Odds.push({
                platform: platform,
                odds: platformOdds.moneyline.team2,
                side: teams.team2
            });
        }
    });

    // Find best odds for each side
    const bestTeam1 = team1Odds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    const bestTeam2 = team2Odds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    if (bestTeam1 && bestTeam2) {
        const arb = arbitrage.findArbitrage([bestTeam1, bestTeam2]);
        if (arb && arb.exists) {
            opportunities.push({
                gameId: game.id,
                sport: game.sport,
                event: game.event,
                startTime: game.startTime,
                market: 'Moneyline',
                marketType: 'moneyline',
                profitPercentage: arb.profitPercentage,
                betAmounts: arbitrage.calculateBetAmounts(arb, 1000),
                bets: arb.bets
            });
        }
    }

    return opportunities;
}

/**
 * Scan spread markets for arbitrage
 * @param {Object} game - Game information
 * @param {Object} allOdds - Odds from all platforms
 * @returns {Array} Array of arbitrage opportunities
 */
function scanSpread(game, allOdds) {
    const opportunities = [];
    const platforms = ['fanduel', 'draftkings', 'underdog', 'kalshi', 'polymarket'];
    const teams = parseEventTeams(game.event);

    // Collect all spread odds
    const team1Odds = [];
    const team2Odds = [];

    platforms.forEach(platform => {
        const platformOdds = allOdds[platform];
        if (platformOdds && platformOdds.spread) {
            team1Odds.push({
                platform: platform,
                odds: platformOdds.spread.odds1,
                side: `${teams.team1} ${platformOdds.spread.team1}`
            });
            team2Odds.push({
                platform: platform,
                odds: platformOdds.spread.odds2,
                side: `${teams.team2} ${platformOdds.spread.team2}`
            });
        }
    });

    // Find best odds for each side
    const bestTeam1 = team1Odds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    const bestTeam2 = team2Odds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    if (bestTeam1 && bestTeam2) {
        const arb = arbitrage.findArbitrage([bestTeam1, bestTeam2]);
        if (arb && arb.exists) {
            opportunities.push({
                gameId: game.id,
                sport: game.sport,
                event: game.event,
                startTime: game.startTime,
                market: 'Spread',
                marketType: 'spread',
                profitPercentage: arb.profitPercentage,
                betAmounts: arbitrage.calculateBetAmounts(arb, 1000),
                bets: arb.bets
            });
        }
    }

    return opportunities;
}

/**
 * Scan totals (over/under) markets for arbitrage
 * @param {Object} game - Game information
 * @param {Object} allOdds - Odds from all platforms
 * @returns {Array} Array of arbitrage opportunities
 */
function scanTotals(game, allOdds) {
    const opportunities = [];
    const platforms = ['fanduel', 'draftkings', 'underdog', 'kalshi', 'polymarket'];

    // Collect all over/under odds
    const overOdds = [];
    const underOdds = [];

    platforms.forEach(platform => {
        const platformOdds = allOdds[platform];
        if (platformOdds && platformOdds.total) {
            overOdds.push({
                platform: platform,
                odds: platformOdds.total.overOdds,
                side: `Over ${platformOdds.total.over}`
            });
            underOdds.push({
                platform: platform,
                odds: platformOdds.total.underOdds,
                side: `Under ${platformOdds.total.under}`
            });
        }
    });

    // Find best odds for each side
    const bestOver = overOdds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    const bestUnder = underOdds.reduce((best, current) =>
        !best || arbitrage.americanToDecimal(current.odds) > arbitrage.americanToDecimal(best.odds) ? current : best
    , null);

    if (bestOver && bestUnder) {
        const arb = arbitrage.findArbitrage([bestOver, bestUnder]);
        if (arb && arb.exists) {
            opportunities.push({
                gameId: game.id,
                sport: game.sport,
                event: game.event,
                startTime: game.startTime,
                market: 'Total',
                marketType: 'total',
                profitPercentage: arb.profitPercentage,
                betAmounts: arbitrage.calculateBetAmounts(arb, 1000),
                bets: arb.bets
            });
        }
    }

    return opportunities;
}

/**
 * Scan all games for all types of arbitrage opportunities
 * @param {number} minProfitPercentage - Minimum profit percentage to return
 * @returns {Array} Array of all arbitrage opportunities
 */
function scanAllGames(minProfitPercentage = 0) {
    const allGames = mockData.getAllGames();
    let allOpportunities = [];

    allGames.forEach(game => {
        const allOdds = mockData.getAllOddsForGame(game.id);

        // Scan different market types
        const moneylineOpps = scanMoneyline(game, allOdds);
        const spreadOpps = scanSpread(game, allOdds);
        const totalOpps = scanTotals(game, allOdds);

        allOpportunities = allOpportunities.concat(moneylineOpps, spreadOpps, totalOpps);
    });

    // Filter by minimum profit percentage
    const filteredOpportunities = allOpportunities.filter(
        opp => opp.profitPercentage >= minProfitPercentage
    );

    // Sort by profit percentage (highest first)
    filteredOpportunities.sort((a, b) => b.profitPercentage - a.profitPercentage);

    return filteredOpportunities;
}

/**
 * Get statistics about current arbitrage opportunities
 * @returns {Object} Statistics object
 */
function getArbitrageStats() {
    const opportunities = scanAllGames();

    const stats = {
        totalOpportunities: opportunities.length,
        averageProfit: opportunities.length > 0
            ? opportunities.reduce((sum, opp) => sum + opp.profitPercentage, 0) / opportunities.length
            : 0,
        bestOpportunity: opportunities.length > 0 ? opportunities[0] : null,
        byMarket: {
            moneyline: opportunities.filter(o => o.marketType === 'moneyline').length,
            spread: opportunities.filter(o => o.marketType === 'spread').length,
            total: opportunities.filter(o => o.marketType === 'total').length
        },
        bySport: {}
    };

    // Count by sport
    opportunities.forEach(opp => {
        if (!stats.bySport[opp.sport]) {
            stats.bySport[opp.sport] = 0;
        }
        stats.bySport[opp.sport]++;
    });

    return stats;
}

module.exports = {
    scanAllGames,
    getArbitrageStats,
    scanMoneyline,
    scanSpread,
    scanTotals
};
