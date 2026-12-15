require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());

app.use(express.json());


// Connect MongoDB

connectDB();


// Home Route

app.get("/", (req, res) => {

    res.send("Shopping Backend is Running");

});


// Product API Route

app.use("/api/products", productRoutes);


// Start Server

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});