const express=require('express');
const cors=require('cors');
const cookieParser=require('cookie-parser');
const app=express();
require("./config/db");
const routes=require('./routes/v1');
const config=require('./config');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cookieParser());

app.use(config.PREFIX,routes);

app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
  });
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
      message: err.message || "Internal Server Error"
    });
  });
module.exports=app;