// Arbitrage Detection Module
// Calculates arbitrage opportunities and optimal bet sizing

/**
 * Convert American odds to decimal odds
 * @param {number} americanOdds - American odds format (e.g., +150, -110)
 * @returns {number} Decimal odds
 */
function americanToDecimal(americanOdds) {
    if (americanOdds > 0) {
        return (americanOdds / 100) + 1;
    } else {
        return (100 / Math.abs(americanOdds)) + 1;
    }
}

/**
 * Convert decimal odds to implied probability
 * @param {number} decimalOdds - Decimal odds
 * @returns {number} Implied probability (0-1)
 */
function decimalToImpliedProbability(decimalOdds) {
    return 1 / decimalOdds;
}

/**
 * Check if there's an arbitrage opportunity
 * @param {Array} odds - Array of {platform, odds, side} objects
 * @returns {Object|null} Arbitrage opportunity details or null
 */
function findArbitrage(odds) {
    if (odds.length < 2) return null;

    // Convert all odds to decimal and calculate implied probabilities
    const bets = odds.map(bet => ({
        ...bet,
        decimalOdds: americanToDecimal(bet.odds),
        impliedProb: decimalToImpliedProbability(americanToDecimal(bet.odds))
    }));

    // Calculate total implied probability
    const totalImpliedProb = bets.reduce((sum, bet) => sum + bet.impliedProb, 0);

    // Arbitrage exists when total implied probability < 1
    if (totalImpliedProb >= 1) {
        return null;
    }

    // Calculate profit percentage
    const profitPercentage = ((1 / totalImpliedProb) - 1) * 100;

    return {
        exists: true,
        profitPercentage: profitPercentage,
        totalImpliedProb: totalImpliedProb,
        bets: bets
    };
}

/**
 * Calculate optimal bet amounts for arbitrage
 * @param {Object} arbitrage - Arbitrage opportunity from findArbitrage
 * @param {number} totalStake - Total amount to invest
 * @returns {Array} Optimal bet amounts for each side
 */
function calculateBetAmounts(arbitrage, totalStake = 100) {
    if (!arbitrage || !arbitrage.exists) {
        return [];
    }

    const betAmounts = arbitrage.bets.map(bet => {
        const stake = (bet.impliedProb / arbitrage.totalImpliedProb) * totalStake;
        const payout = stake * bet.decimalOdds;
        const profit = payout - totalStake;

        return {
            platform: bet.platform,
            side: bet.side,
            odds: bet.odds,
            decimalOdds: bet.decimalOdds,
            stake: Math.round(stake * 100) / 100,
            payout: Math.round(payout * 100) / 100,
            profit: Math.round(profit * 100) / 100
        };
    });

    return betAmounts;
}

/**
 * Find two-way arbitrage opportunities (e.g., Team A vs Team B, Over/Under)
 * @param {Object} market - Market with two sides
 * @returns {Object|null} Arbitrage opportunity or null
 */
function findTwoWayArbitrage(market) {
    const { event, side1, side2 } = market;

    // Find best odds for each side across all platforms
    const bestSide1 = side1.reduce((best, current) =>
        !best || americanToDecimal(current.odds) > americanToDecimal(best.odds) ? current : best
    );

    const bestSide2 = side2.reduce((best, current) =>
        !best || americanToDecimal(current.odds) > americanToDecimal(best.odds) ? current : best
    );

    const arbitrage = findArbitrage([bestSide1, bestSide2]);

    if (!arbitrage) return null;

    return {
        event: event,
        type: market.type,
        arbitrage: arbitrage,
        betAmounts: calculateBetAmounts(arbitrage, 100)
    };
}

/**
 * Find three-way arbitrage opportunities (e.g., Win/Draw/Lose)
 * @param {Object} market - Market with three outcomes
 * @returns {Object|null} Arbitrage opportunity or null
 */
function findThreeWayArbitrage(market) {
    const { event, side1, side2, side3 } = market;

    // Find best odds for each outcome across all platforms
    const bestSide1 = side1.reduce((best, current) =>
        !best || americanToDecimal(current.odds) > americanToDecimal(best.odds) ? current : best
    );

    const bestSide2 = side2.reduce((best, current) =>
        !best || americanToDecimal(current.odds) > americanToDecimal(best.odds) ? current : best
    );

    const bestSide3 = side3.reduce((best, current) =>
        !best || americanToDecimal(current.odds) > americanToDecimal(best.odds) ? current : best
    );

    const arbitrage = findArbitrage([bestSide1, bestSide2, bestSide3]);

    if (!arbitrage) return null;

    return {
        event: event,
        type: market.type,
        arbitrage: arbitrage,
        betAmounts: calculateBetAmounts(arbitrage, 100)
    };
}

module.exports = {
    americanToDecimal,
    decimalToImpliedProbability,
    findArbitrage,
    calculateBetAmounts,
    findTwoWayArbitrage,
    findThreeWayArbitrage
};
