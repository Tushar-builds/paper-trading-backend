const watchlistModel = require("../models/watchlist.model")
const { getStockPrice } = require("../services/stock.service")
const mongoose = require("mongoose")

function watchlistSocket(io){

    io.on("connection",(socket)=>{

        console.log("User connected:", socket.id)

        socket.on("subscribeWatchlist", async(userId)=>{

            console.log("Received userId:", userId)

            // validate ObjectId
            if(!mongoose.Types.ObjectId.isValid(userId)){
                console.log("Invalid userId received")
                return
            }

            setInterval(async()=>{

                const stocks = await watchlistModel.find({ user: userId })

                const result = await Promise.all(
                    stocks.map(async(stock)=>{

                        const price = await getStockPrice(stock.symbol)

                        return{
                            symbol:stock.symbol,
                            price
                        }

                    })
                )

                socket.emit("watchlistUpdate", result)

            },5000)

        })

    })

}

module.exports = watchlistSocket