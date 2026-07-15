const mongoose = require('mongoose');
require("dotenv").config();

const DatabaseConnection = () =>{
    mongoose.connect(process.env.DATABASE)
    .then(()=>{
        console.log('Database connected succesfully')
    })
    .catch((err)=>{
        console.log(err)
    })
}

module.exports = DatabaseConnection;