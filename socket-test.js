const io = require("socket.io-client")

const socket = io("http://localhost:2000")

socket.on("connect", () => {
    console.log("Connected to server:", socket.id)

    // subscribe to watchlist updates
    socket.emit("subscribeWatchlist", "69b4f011bb75e40066a93e49")
})

socket.on("watchlistUpdate", (data) => {
    console.log("Live Watchlist Update:", data)
})