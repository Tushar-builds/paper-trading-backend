require('dotenv').config()

const http = require("http")
const { Server } = require("socket.io")

const app = require('./src/app')
const { connectDB } = require('./src/config/db')
const watchlistSocket = require("./src/sockets/watchlist.socket")
;



connectDB()

const PORT = process.env.PORT

// create HTTP server
const server = http.createServer(app)

// attach socket.io
const io = new Server(server,{
    cors:{
        origin:"*"
    }
})
watchlistSocket(io)

// test socket connection
io.on("connection",(socket)=>{
    console.log("User connected:", socket.id)

    socket.on("disconnect",()=>{
        console.log("User disconnected")
    })
})

server.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})