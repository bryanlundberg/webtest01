require('dotenv').config()

module.exports = {
  USER: process.env.USER,
  PASSWORD: process.env.PASSWORD,
  DB: process.env.NODE_ENV === 'development' ? process.env.DB : process.env.LIVE_DB,
  DISCORD_CLIENT_ID: process.env.NODE_ENV === 'development' ? process.env.DISCORD_CLIENT_ID : process.env.LIVE_DISCORD_CLIENT_ID,
  DISCORD_CLIENT_SECRET: process.env.NODE_ENV === 'development' ? process.env.DISCORD_CLIENT_SECRET : process.env.LIVE_DISCORD_CLIENT_SECRET,
  SECRET: process.env.NODE_ENV === 'development' ? process.env.SECRET : process.env.LIVE_SECRET,
  MONGODB_URI: `mongodb+srv://${process.env.USER}:${process.env.PASSWORD}@cluster0.y0eyldh.mongodb.net/${process.env.DB}?retryWrites=true&w=majority`,
  ADMIN_ID: `${process.env.ADMIN_ID}`,
  HOST: process.env.NODE_ENV === 'development' ? `${process.env.HOST}` : `${process.env.LIVE_HOST}`,
  PAYPAL_API_TOKEN: process.env.NODE_ENV === 'development' ? `${process.env.PAYPAL_API}/v1/oauth2/token` : `${process.env.LIVE_PAYPAL_API}/v1/oauth2/token`,
  PAYPAL_HOST_CAPTURE: process.env.NODE_ENV === 'development' ? `${process.env.HOST}/payment/capture-order` : `${process.env.LIVE_HOST}/payment/capture-order`,
  PAYPAL_HOST_CANCEL: process.env.NODE_ENV === 'development' ? `${process.env.HOST}/payment/cancel-payment` : `${process.env.LIVE_HOST}/payment/cancel-payment`,
  PAYPAL_TOKEN_AUTH: process.env.NODE_ENV === 'development' ? `Basic ${Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET_KEY}`).toString('base64')}` : `Basic ${Buffer.from(`${process.env.LIVE_PAYPAL_CLIENT_ID}:${process.env.LIVE_PAYPAL_SECRET_KEY}`).toString('base64')}`,
  PAYPAL_API_CHECKOUT: process.env.NODE_ENV === 'development' ? `${process.env.PAYPAL_API}/v2/checkout/orders` : `${process.env.LIVE_PAYPAL_API}/v2/checkout/orders`
}
