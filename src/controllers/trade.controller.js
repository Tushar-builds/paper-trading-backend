const userModel = require("../models/user.model")
const portfolioModel = require("../models/portfolio.model")
const transactionModel = require("../models/transaction.model")


const {getStockPrice} = require("../services/stock.service")



async function buyStock(req,res){

    const user = req.user
    const {symbol,quantity} = req.body

    try {

        const price = await getStockPrice(symbol)
        const total = price * quantity

        if(user.balance < total){
            return res.status(400).json({error:"Insufficient funds"})
        }

        let portfolioEntry = await portfolioModel.findOne({
            user:user._id,
            symbol:symbol.toUpperCase()
        })

        if(!portfolioEntry){

            portfolioEntry = new portfolioModel({
                user:user._id,
                symbol:symbol.toUpperCase(),
                quantity,
                avgPrice:price
            })

        }else{

            const totalShares = portfolioEntry.quantity + quantity

            const newAvgPrice =
                (portfolioEntry.quantity * portfolioEntry.avgPrice + quantity * price) /
                totalShares

            portfolioEntry.quantity = totalShares
            portfolioEntry.avgPrice = newAvgPrice
        }

        await portfolioEntry.save()

        user.balance -= total
        await user.save()

        const transaction = new transactionModel({
            user:user._id,
            symbol:symbol.toUpperCase(),
            type:"BUY",
            quantity,
            price,
            total
        })

        await transaction.save()

        res.status(200).json({
            message:"Stock purchased successfully",
            portfolio:portfolioEntry
        })

    } catch (error) {

        res.status(400).json({error:error.message})

    }
}


async function sellStock(req,res){
    const user = req.user
    const {symbol,quantity} = req.body;
    const symbolUpper = symbol.toUpperCase()

    try {
        const price = await getStockPrice(symbol);
        const total = price * quantity; 

        const portfolioEntry = await portfolioModel.findOne({ user: user._id, symbol: symbolUpper });
        if (!portfolioEntry || portfolioEntry.quantity < quantity) {
            return res.status(400).json({ error: "Not enough stock to sell" });
        }   

        user.balance += total;
        await user.save();
        portfolioEntry.quantity -= quantity;
        if (portfolioEntry.quantity === 0) {
            await portfolioModel.deleteOne({ _id: portfolioEntry._id })
        } else {
            await portfolioEntry.save();
        }   

        const transaction = new transactionModel({
            user: user._id,
            symbol: symbolUpper,
            type: "SELL",
            quantity,
            price,
            total
        });
        await transaction.save();   

        res.status(200).json({ message: "Stock sold successfully" });
    } catch (error) {

        res.status(400).json({ error: error.message });
    }   
}

async function getPortfolio(req, res) {

    const user = req.user

    try {

        const portfolio = await portfolioModel.find({ user: user._id })

        const result = await Promise.all(
            portfolio.map(async (stock) => {

                const currentPrice = await getStockPrice(stock.symbol)

                const investment = Number((stock.avgPrice * stock.quantity).toFixed(2))
                const currentValue = Number((currentPrice * stock.quantity).toFixed(2))
                const profitLoss = Number((currentValue - investment).toFixed(2))

                return {
                    symbol: stock.symbol,
                    quantity: stock.quantity,
                    avgPrice: stock.avgPrice,
                    currentPrice,
                    investment,
                    currentValue,
                    profitLoss
                }
            })
        )

        res.status(200).json({
            portfolio: result
        })

    } catch (error) {

        res.status(400).json({
            error: error.message
        })
    }
}


async function getPortfolioSummary(req, res) {

    const user = req.user

    try {

        const portfolio = await portfolioModel.find({ user: user._id })

        const result = await Promise.all(
            portfolio.map(async(stock)=>{

                const currentPrice = await getStockPrice(stock.symbol)

                const investment = stock.avgPrice * stock.quantity
                const value = currentPrice * stock.quantity

                return {
                    investment,
                    value
                }
            })
        )

        let totalInvestment = 0
        let currentValue = 0

        result.forEach(stock => {
            totalInvestment += stock.investment
            currentValue += stock.value
        })

        const totalProfitLoss = currentValue - totalInvestment

        res.status(200).json({
            totalInvestment,
            currentValue,
            totalProfitLoss
        })

    } catch (error) {

        res.status(400).json({
            error: error.message
        })
    }
}


async function transactionHistory(req,res){
    const user = req.user
    try {
        const transactions = await transactionModel.find({user:user._id}).sort({createdAt:-1})
        res.status(200).json({transactions})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}
module.exports = {buyStock,sellStock,getPortfolio,transactionHistory,getPortfolioSummary}