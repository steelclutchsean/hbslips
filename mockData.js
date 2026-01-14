// Mock Data Generators for Betting Platforms
// Simulates odds from FanDuel, DraftKings, Underdog, Kalshi, and Polymarket

/**
 * Generate random odds with slight variations across platforms
 * This creates realistic scenarios including some arbitrage opportunities
 */

function generateNFLGames() {
    return [
        {
            id: 'nfl_1',
            sport: 'NFL',
            event: 'Kansas City Chiefs vs Buffalo Bills',
            startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 'nfl_2',
            sport: 'NFL',
            event: 'San Francisco 49ers vs Philadelphia Eagles',
            startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 'nfl_3',
            sport: 'NFL',
            event: 'Dallas Cowboys vs Detroit Lions',
            startTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 'nfl_4',
            sport: 'NFL',
            event: 'Miami Dolphins vs Baltimore Ravens',
            startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];
}

function generateNBAGames() {
    return [
        {
            id: 'nba_1',
            sport: 'NBA',
            event: 'Los Angeles Lakers vs Boston Celtics',
            startTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 'nba_2',
            sport: 'NBA',
            event: 'Golden State Warriors vs Phoenix Suns',
            startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: 'nba_3',
            sport: 'NBA',
            event: 'Milwaukee Bucks vs Denver Nuggets',
            startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];
}

// Platform-specific odds with slight variations
// Some combinations will create arbitrage opportunities

function getFanDuelOdds(gameId) {
    const oddsMap = {
        'nfl_1': {
            moneyline: { team1: -120, team2: +150 },
            spread: { team1: -3.5, odds1: -105, team2: +3.5, odds2: -105 },
            total: { over: 50.5, overOdds: -105, under: 50.5, underOdds: -105 }
        },
        'nfl_2': {
            moneyline: { team1: +165, team2: -200 },
            spread: { team1: +4.5, odds1: -115, team2: -4.5, odds2: -105 },
            total: { over: 47.5, overOdds: -110, under: 47.5, underOdds: -110 }
        },
        'nfl_3': {
            moneyline: { team1: -180, team2: +155 },
            spread: { team1: -3.5, odds1: -105, team2: +3.5, odds2: -115 },
            total: { over: 52.5, overOdds: -112, under: 52.5, underOdds: -108 }
        },
        'nfl_4': {
            moneyline: { team1: +140, team2: -165 },
            spread: { team1: +3.5, odds1: -110, team2: -3.5, odds2: -110 },
            total: { over: 48.5, overOdds: -105, under: 48.5, underOdds: -115 }
        },
        'nba_1': {
            moneyline: { team1: -220, team2: +185 },
            spread: { team1: -5.5, odds1: -110, team2: +5.5, odds2: -110 },
            total: { over: 225.5, overOdds: -110, under: 225.5, underOdds: -110 }
        },
        'nba_2': {
            moneyline: { team1: +120, team2: -145 },
            spread: { team1: +2.5, odds1: -108, team2: -2.5, odds2: -112 },
            total: { over: 230.5, overOdds: -115, under: 230.5, underOdds: -105 }
        },
        'nba_3': {
            moneyline: { team1: -110, team2: -110 },
            spread: { team1: -1.5, odds1: -110, team2: +1.5, odds2: -110 },
            total: { over: 220.5, overOdds: -110, under: 220.5, underOdds: -110 }
        }
    };

    return oddsMap[gameId] || null;
}

function getDraftKingsOdds(gameId) {
    const oddsMap = {
        'nfl_1': {
            moneyline: { team1: +140, team2: +140 },
            spread: { team1: -3.5, odds1: +105, team2: +3.5, odds2: +105 },
            total: { over: 50.5, overOdds: +105, under: 50.5, underOdds: +105 }
        },
        'nfl_2': {
            moneyline: { team1: +170, team2: -205 },
            spread: { team1: +4.5, odds1: -110, team2: -4.5, odds2: -110 },
            total: { over: 47.5, overOdds: -108, under: 47.5, underOdds: -112 }
        },
        'nfl_3': {
            moneyline: { team1: -175, team2: +150 },
            spread: { team1: -3.5, odds1: -108, team2: +3.5, odds2: -112 },
            total: { over: 52.5, overOdds: -110, under: 52.5, underOdds: -110 }
        },
        'nfl_4': {
            moneyline: { team1: +145, team2: -170 },
            spread: { team1: +3.5, odds1: -112, team2: -3.5, odds2: -108 },
            total: { over: 48.5, overOdds: -110, under: 48.5, underOdds: -110 }
        },
        'nba_1': {
            moneyline: { team1: -215, team2: +180 },
            spread: { team1: -5.5, odds1: -112, team2: +5.5, odds2: -108 },
            total: { over: 225.5, overOdds: -108, under: 225.5, underOdds: -112 }
        },
        'nba_2': {
            moneyline: { team1: +125, team2: -150 },
            spread: { team1: +2.5, odds1: -110, team2: -2.5, odds2: -110 },
            total: { over: 230.5, overOdds: -110, under: 230.5, underOdds: -110 }
        },
        'nba_3': {
            moneyline: { team1: -105, team2: -115 },
            spread: { team1: -1.5, odds1: -108, team2: +1.5, odds2: -112 },
            total: { over: 220.5, overOdds: -112, under: 220.5, underOdds: -108 }
        }
    };

    return oddsMap[gameId] || null;
}

function getUnderdogOdds(gameId) {
    const oddsMap = {
        'nfl_1': {
            moneyline: { team1: -155, team2: +135 },
            spread: { team1: -3.5, odds1: -108, team2: +3.5, odds2: -112 },
            total: { over: 50.5, overOdds: -120, under: 50.5, underOdds: +100 }
        },
        'nfl_2': {
            moneyline: { team1: +160, team2: -195 },
            spread: { team1: +4.5, odds1: -112, team2: -4.5, odds2: -108 },
            total: { over: 47.5, overOdds: -105, under: 47.5, underOdds: -115 }
        },
        'nfl_3': {
            moneyline: { team1: -185, team2: +160 },
            spread: { team1: -3.5, odds1: -110, team2: +3.5, odds2: -110 },
            total: { over: 52.5, overOdds: -115, under: 52.5, underOdds: -105 }
        },
        'nfl_4': {
            moneyline: { team1: +135, team2: -160 },
            spread: { team1: +3.5, odds1: -108, team2: -3.5, odds2: -112 },
            total: { over: 48.5, overOdds: -112, under: 48.5, underOdds: -108 }
        },
        'nba_1': {
            moneyline: { team1: -210, team2: +175 },
            spread: { team1: -5.5, odds1: -108, team2: +5.5, odds2: -112 },
            total: { over: 225.5, overOdds: -112, under: 225.5, underOdds: -108 }
        },
        'nba_2': {
            moneyline: { team1: +130, team2: -155 },
            spread: { team1: +2.5, odds1: -112, team2: -2.5, odds2: -108 },
            total: { over: 230.5, overOdds: -108, under: 230.5, underOdds: -112 }
        },
        'nba_3': {
            moneyline: { team1: -108, team2: -112 },
            spread: { team1: -1.5, odds1: -112, team2: +1.5, odds2: -108 },
            total: { over: 220.5, overOdds: -108, under: 220.5, underOdds: -112 }
        }
    };

    return oddsMap[gameId] || null;
}

function getKalshiOdds(gameId) {
    // Kalshi uses probability markets (0-100 cents = $0-$1)
    // Convert to American odds for consistency
    const oddsMap = {
        'nfl_1': {
            moneyline: { team1: -140, team2: +120 },
            spread: { team1: -3.5, odds1: -115, team2: +3.5, odds2: -105 },
            total: { over: 50.5, overOdds: -118, under: 50.5, underOdds: -102 }
        },
        'nfl_2': {
            moneyline: { team1: +175, team2: -210 },
            spread: { team1: +4.5, odds1: -108, team2: -4.5, odds2: -112 },
            total: { over: 47.5, overOdds: -112, under: 47.5, underOdds: -108 }
        },
        'nfl_3': {
            moneyline: { team1: -170, team2: +145 },
            spread: { team1: -3.5, odds1: -112, team2: +3.5, odds2: -108 },
            total: { over: 52.5, overOdds: -108, under: 52.5, underOdds: -112 }
        },
        'nfl_4': {
            moneyline: { team1: +150, team2: -175 },
            spread: { team1: +3.5, odds1: -115, team2: -3.5, odds2: -105 },
            total: { over: 48.5, overOdds: -108, under: 48.5, underOdds: -112 }
        },
        'nba_1': {
            moneyline: { team1: -225, team2: +190 },
            spread: { team1: -5.5, odds1: -115, team2: +5.5, odds2: -105 },
            total: { over: 225.5, overOdds: -105, under: 225.5, underOdds: -115 }
        },
        'nba_2': {
            moneyline: { team1: +115, team2: -140 },
            spread: { team1: +2.5, odds1: -105, team2: -2.5, odds2: -115 },
            total: { over: 230.5, overOdds: -112, under: 230.5, underOdds: -108 }
        },
        'nba_3': {
            moneyline: { team1: -112, team2: -108 },
            spread: { team1: -1.5, odds1: -105, team2: +1.5, odds2: -115 },
            total: { over: 220.5, overOdds: -115, under: 220.5, underOdds: -105 }
        }
    };

    return oddsMap[gameId] || null;
}

function getPolymarketOdds(gameId) {
    // Polymarket uses probability percentages, convert to American odds
    const oddsMap = {
        'nfl_1': {
            moneyline: { team1: -148, team2: +128 },
            spread: { team1: -3.5, odds1: -105, team2: +3.5, odds2: -115 },
            total: { over: 50.5, overOdds: -112, under: 50.5, underOdds: -108 }
        },
        'nfl_2': {
            moneyline: { team1: +168, team2: -198 },
            spread: { team1: +4.5, odds1: -105, team2: -4.5, odds2: -115 },
            total: { over: 47.5, overOdds: -115, under: 47.5, underOdds: -105 }
        },
        'nfl_3': {
            moneyline: { team1: -178, team2: +152 },
            spread: { team1: -3.5, odds1: -115, team2: +3.5, odds2: -105 },
            total: { over: 52.5, overOdds: -105, under: 52.5, underOdds: -115 }
        },
        'nfl_4': {
            moneyline: { team1: +142, team2: -168 },
            spread: { team1: +3.5, odds1: -105, team2: -3.5, odds2: -115 },
            total: { over: 48.5, overOdds: -115, under: 48.5, underOdds: -105 }
        },
        'nba_1': {
            moneyline: { team1: -218, team2: +182 },
            spread: { team1: -5.5, odds1: -105, team2: +5.5, odds2: -115 },
            total: { over: 225.5, overOdds: -115, under: 225.5, underOdds: -105 }
        },
        'nba_2': {
            moneyline: { team1: +122, team2: -148 },
            spread: { team1: +2.5, odds1: -115, team2: -2.5, odds2: -105 },
            total: { over: 230.5, overOdds: -105, under: 230.5, underOdds: -115 }
        },
        'nba_3': {
            moneyline: { team1: -110, team2: -110 },
            spread: { team1: -1.5, odds1: -115, team2: +1.5, odds2: -105 },
            total: { over: 220.5, overOdds: -105, under: 220.5, underOdds: -115 }
        }
    };

    return oddsMap[gameId] || null;
}

function getAllGames() {
    return [...generateNFLGames(), ...generateNBAGames()];
}

function getAllOddsForGame(gameId) {
    return {
        fanduel: getFanDuelOdds(gameId),
        draftkings: getDraftKingsOdds(gameId),
        underdog: getUnderdogOdds(gameId),
        kalshi: getKalshiOdds(gameId),
        polymarket: getPolymarketOdds(gameId)
    };
}

module.exports = {
    getAllGames,
    getAllOddsForGame,
    getFanDuelOdds,
    getDraftKingsOdds,
    getUnderdogOdds,
    getKalshiOdds,
    getPolymarketOdds
};
