require("dotenv").config();

const { getStockPrice } = require("./src/services/stock.service");

(async () => {
  const price = await getStockPrice("AAPL");
  console.log("AAPL Price:", price);
})();