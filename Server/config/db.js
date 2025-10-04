const mongoose = require("mongoose");
require('dotenv').config();
const Mongo_uri = process.env.mongodb_uri

const connectDb = async () => {
    try {
        await mongoose.connect(Mongo_uri);
        console.log('mongodb connected');
        
    }catch(err){
        console.error("mongodb connection error", err.message);
        process.exit(1)
    }
}

module.exports = connectDb