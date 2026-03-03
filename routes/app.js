const express = require('express');
var expressWinston = require('express-winston');
var winston = require('winston');

//Making the router
var router = express.Router();

// Define a route for GET requests to the root URL
router.get('/', (req, res, next) => {
  res.send('Court Ops - Basketball Backend Devops Project Developed by Sanje Divakaran');
});

// Route that may throw an error
router.get('/error', (req, res, next) => {
  // Simulating an error
  throw new Error('Something went wrong!');
});

// Route that uses next(error) for asynchronous code
router.get('/async-error', (req, res, next) => {
  // Simulating an asynchronous operation that fails
  setTimeout(() => {
    try {
      // Something that might fail
      const result = nonExistentFunction(); // This will throw an error
      res.send(result);
    }
    catch (error) {
      next(error); // Pass errors to Express
    }
    }, 100);
});

module.exports = router;