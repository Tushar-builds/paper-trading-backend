const express = require("express")
const router = express.Router()

const { getStock } = require("../controllers/stock.controller")
const { searchStocks } = require("../controllers/stock.controller")


router.get("/search", searchStocks)
router.get("/:symbol", getStock)



module.exports = router