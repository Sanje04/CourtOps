// index.js

// Requiring module
var express = require('express');
var expressWinston = require('express-winston');
var winston = require('winston'); // for transports.Console

// Importing all the routes
const approute = require("./routes/app.js")
const gamesroute = require("./routes/games.js")
const healthroute = require("./routes/health.js")

// Creating express server
var app = module.exports = express();

// Handling routes request
app.use("/", approute)
app.use("/", gamesroute)
app.use("/", healthroute)

// Express Winston error logging
 // express-winston errorLogger makes sense AFTER the router.
app.use(expressWinston.errorLogger({
    transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'errlogs/requests.log' })
    ],
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.json()
    ),
    meta: true,
    msg: "HTTP {{req.method}} {{req.url}}",
    expressFormat: true
}));

// Server setup
app.listen((3000), () => {
    console.log("Server is Running")
})