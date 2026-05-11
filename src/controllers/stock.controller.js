const { getStockPrice } = require("../services/stock.service")

async function getStock(req,res){

    const { symbol } = req.params

    try{

        const price = await getStockPrice(symbol.toUpperCase())

        res.status(200).json({
            symbol: symbol.toUpperCase(),
            price
        })

    }catch(error){

        res.status(400).json({
            error:error.message
        })

    }

}
const axios = require("axios")

async function searchStocks(req,res){

    const { q } = req.query

    try{

        const response = await axios.get(
            `https://finnhub.io/api/v1/search?q=${q}&token=${process.env.FINNHUB_API_KEY}`
        )

        const results = response.data.result
            .filter(stock => stock.type === "Common Stock")
            .slice(0,5)
            .map(stock => ({
                symbol: stock.symbol,
                name: stock.description
            }))

        res.status(200).json(results)

    }catch(error){

        res.status(400).json({error:error.message})

    }

}

module.exports = { getStock, searchStocks }