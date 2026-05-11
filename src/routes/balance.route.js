const express = require('express');
const router = express.Router();
const {authMiddleware} = require("../middlewares/auth.middleware")
const  {getBalance,depositMoney,withdrawMoney}= require("../controllers/balance.controller")

router.get("/",authMiddleware,getBalance)
router.post("/deposit", authMiddleware, depositMoney)
router.post("/withdraw", authMiddleware, withdrawMoney)

module.exports = router;