const express = require('express');
const router = express.Router();
const {authMiddleware} = require("../middlewares/auth.middleware")
const {buyStock,sellStock} = require("../controllers/trade.controller") 
const validateTrade = require("../middlewares/validate.middleware")
router.post("/buy",authMiddleware,validateTrade,buyStock)
router.post("/sell",authMiddleware,sellStock) 

module.exports = router;