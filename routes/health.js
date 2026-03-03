const express = require('express');

//Making the router
var router = express.Router();

router.get('/health', (req, res, next) => {
    res.status(200).send('OKAY');
});

module.exports = router;