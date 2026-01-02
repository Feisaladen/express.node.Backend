const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');

dotenv.config(); // load env variables

const app = express(); // handles routes and middlewares

connectDB(); // connect to database 

app.use(express.json()); // middleware to parse Json bodies  

// define routes
app.use('/Routes/studentRoutes.js', require('./Routes/studentRoutes.js')); // import studdent routes

// start the server
const PORT =  process.env.PORT || 5000;

// listen on specified port 
app.listen(PORT, ()=> {
     console.log('server running on http://localhost:${PORT}')
});
