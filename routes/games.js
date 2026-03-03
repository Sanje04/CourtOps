const express = require('express');

//Making the router
var router = express.Router();

//queriering the games
router.get('/games', (req, res, next)=> {
    const { date } = req.query;
    res.send(`Search date: ${date}`);
});

module.exports = router;