const express = require('express');
const router = express.Router();
const {authMiddleware} = require("../middlewares/auth.middleware")
const {transactionHistory}= require("../controllers/trade.controller")


router.get("/transactions",authMiddleware,transactionHistory)

module.exports = router;