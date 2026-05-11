const User = require("../models/user.model")
const Portfolio = require("../models/portfolio.model")
const {getStockPrice} = require("../services/stock.service")

exports.getLeaderboard = async (req, res) => {

    try {

        const users = await User.find()

        const leaderboard = []

        for (const user of users) {

            const portfolio = await Portfolio.find({ user: user._id })

            let portfolioValue = 0

            for (const stock of portfolio) {

                const price = await getStockPrice(stock.symbol)

                portfolioValue += price * stock.quantity
            }

            const totalValue = portfolioValue + user.balance

            const initial = user.initialBalance || 100000
            const profit = totalValue - initial

            leaderboard.push({
                user: user.email,
                totalValue,
                profit
            })
        }

        leaderboard.sort((a, b) => b.profit - a.profit)

        res.json(leaderboard)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}