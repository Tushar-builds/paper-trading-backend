const express = require('express');
const router = express.Router();
const {authMiddleware} = require("../middlewares/auth.middleware")
const {getPortfolio} = require("../controllers/trade.controller")
const {getPortfolioSummary} = require("../controllers/trade.controller")



router.get("/portfolio",authMiddleware,getPortfolio)
router.get("/portfolio/summary",authMiddleware,getPortfolioSummary)
module.exports = router;