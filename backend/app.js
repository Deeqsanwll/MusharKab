const express = require("express");
require("dotenv").config({debug:true});
const app = express();
const rateLimit = require('express-rate-limit'); // 1. Import limiter
const cors = require("cors");
const cookieParser = require("cookie-parser");
app.use(express.json());
app.set('trust proxy', 1); 
app.use(cookieParser());
app.use(cors())
const Authroutes = require("./routes/auth-routes");
const { db } = require("./config/mongodbcon");
app.use("/api", Authroutes);
const PORT = process.env.PORT || 3000
app.listen(PORT, db, () => console.log(`server running port : ${PORT}`))


