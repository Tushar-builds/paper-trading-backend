const axios = require("axios")
const stockCache = require("../utils/cache")

async function getStockPrice(symbol){

    if(stockCache.has(symbol)){
        return stockCache.get(symbol)
    }

    try{

        const response = await axios.get(
        `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${process.env.FINNHUB_API_KEY}`
        )

        const price = response.data.c

        stockCache.set(symbol,price)

        return price

    }catch(error){

        console.error("Stock API error:", error.message)
        throw new Error("Failed to fetch stock price")

    }
}

module.exports = { getStockPrice }