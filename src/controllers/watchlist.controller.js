const watchlistModel = require("../models/watchlist.model")

async function addWatchlist(req,res){

    const user = req.user
    const { symbol } = req.body

    try{

        const entry = new watchlistModel({
            user:user._id,
            symbol:symbol.toUpperCase()
        })

        await entry.save()

        res.status(200).json({
            message:"Stock added to watchlist"
        })

    }catch(error){

        res.status(400).json({error:error.message})

    }

}
async function removeWatchlist(req,res){

    const user = req.user
    const { symbol } = req.params

    try{

        await watchlistModel.deleteOne({
            user:user._id,
            symbol:symbol.toUpperCase()
        })

        res.status(200).json({
            message:"Stock removed"
        })

    }catch(error){

        res.status(400).json({error:error.message})

    }

}
const { getStockPrice } = require("../services/stock.service")

async function getWatchlist(req,res){

    const user = req.user

    try{

        const stocks = await watchlistModel.find({user:user._id})

        const result = await Promise.all(
            stocks.map(async(stock)=>{

                const price = await getStockPrice(stock.symbol)

                return{
                    symbol:stock.symbol,
                    price
                }

            })
        )

        res.status(200).json(result)

    }catch(error){

        res.status(400).json({error:error.message})

    }

}

module.exports={
    addWatchlist,
    removeWatchlist,
    getWatchlist
}