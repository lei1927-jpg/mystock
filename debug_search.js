const YahooFinance = require('yahoo-finance2').default;
const yahooFinance = new YahooFinance();

async function debug() {
    try {
        console.log('Searching for "TSMC"...');
        const results = await yahooFinance.search('TSMC');
        console.log('Search Results:', JSON.stringify(results, null, 2));
    } catch (e) {
        console.error('Error:', e);
    }
}

debug();
