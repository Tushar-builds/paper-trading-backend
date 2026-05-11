const express = require("express")
const router = express.Router()

const {authMiddleware} = require("../middlewares/auth.middleware")

const {
addWatchlist,
removeWatchlist,
getWatchlist
} = require("../controllers/watchlist.controller")

router.post("/",authMiddleware,addWatchlist)

router.delete("/:symbol",authMiddleware,removeWatchlist)

router.get("/",authMiddleware,getWatchlist)

module.exports = router