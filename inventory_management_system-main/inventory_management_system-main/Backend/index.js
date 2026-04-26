const connectToMongo = require('./db')

const express = require('express')
const app = express()
const port = process.env.PORT || 3001

const cors = require('cors')
const router = require('./Routes/router')

const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: allowedOrigins.length ? allowedOrigins : true,
}));
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "Inventory Management API is running." });
});
app.use(router);

const startServer = async () => {
  try {
    await connectToMongo();

    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`)
    })
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

startServer();
