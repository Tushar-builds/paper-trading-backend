const NodeCache = require("node-cache")

const stockCache = new NodeCache({
    stdTTL:30
})

module.exports = stockCache