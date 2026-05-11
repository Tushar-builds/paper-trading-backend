const express = require('express');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const cors = require("cors");


const rateLimiter = require("./middlewares/rateLimiter.middleware")


const authRoutes = require('./routes/auth.route');
const sellbuyRoutes = require('./routes/sellbuy.route')
const portfolioRoutes = require('./routes/portfolio.route');
const transactionRoutes = require('./routes/transactions.route');
const balanceRoutes = require('./routes/balance.route');
const stockRoutes = require("./routes/stock.route")
const watchlistRoutes = require("./routes/watchlist.route")
const leaderboardRoutes = require("./routes/leaderboard.route")





const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use('/api', rateLimiter);
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))







app.use('/api/auth', authRoutes);
app.use('/api/trade', sellbuyRoutes)
app.use('/api', portfolioRoutes)
app.use('/api', transactionRoutes)
app.use('/api/wallet', balanceRoutes);
app.use('/api/stocks', stockRoutes)
app.use("/api/watchlist",watchlistRoutes)
app.use("/api/leaderboard", leaderboardRoutes)





module.exports = app;