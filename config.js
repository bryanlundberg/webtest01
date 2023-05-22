require('dotenv').config()

module.exports = {
    USER: process.env.USER,
    PASSWORD: process.env.PASSWORD,
    DB: process.env.DB,
    DISCORD_CLIENT_ID: process.env.DISCORD_CLIENT_ID,
    DISCORD_CLIENT_SECRET: process.env.DISCORD_CLIENT_SECRET,
    SECRET: process.env.SECRET,
    MONGODB_URI: `mongodb+srv://${process.env.USER}:${process.env.PASSWORD}@cluster0.y0eyldh.mongodb.net/${process.env.DB}?retryWrites=true&w=majority`,
    PAYPAL_CLIENT_ID: process.env.PAYPAL_CLIENT_ID,
    PAYPAL_SECRET_KEY: process.env.PAYPAL_SECRET_KEY,
    PAYPAL_API: process.env.PAYPAL_API,
    HOST: process.env.HOST
}