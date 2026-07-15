const express = require('express');
const cors = require('cors');
const DatabaseConnection = require('./config/db');
const teacherRoute = require('./routes/teacherRoute');
require('dotenv').config();


const port = process.env.PORT;
const app = express();
app.use(cors());
app.use(express.json());
DatabaseConnection()

app.listen(port,()=>{
    console.log('server is running on ${port}');
})