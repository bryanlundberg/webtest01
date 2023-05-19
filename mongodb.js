require("dotenv").config()
const mongoose = require("mongoose");
const USER = process.env.USER
const PASSWORD = process.env.PASSWORD
const DB = process.env.DB

mongoose.set("strictQuery", false);

async function startMongooseDB() {
    try {
        const a = await mongoose.connect(
            `mongodb+srv://${USER}:${PASSWORD}@cluster0.y0eyldh.mongodb.net/${DB}?retryWrites=true&w=majority`
          );
    } catch (error) {
        console.log(error)
    }

}

module.exports = { startMongooseDB };