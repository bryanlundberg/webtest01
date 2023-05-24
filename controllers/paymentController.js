import axios from 'axios'
const Token = require("../models/Token");
const { PAYPAL_API, PAYPAL_CLIENT_ID, PAYPAL_SECRET_KEY, HOST } = require('../config')
const randomstring = require("randomstring")

export const createOrder = async (req, res) => {
    try {
      const order = {
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: "5.00",
            },
          },
        ],
        application_context: {
          brand_name: "wubot.com",
          landing_page: "NO_PREFERENCE",
          user_action: "PAY_NOW",
          return_url: `${HOST}/payment/capture-order`,
          cancel_url: `${HOST}/payment/cancel-payment`,
        },
      };
  
  
      // format the body
      const params = new URLSearchParams();
      params.append("grant_type", "client_credentials");
  
      // Generate an access token
      const {
        data: { access_token },
      } = await axios.post(
        `${PAYPAL_API}/v1/oauth2/token`,
        params,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          auth: {
            username: PAYPAL_CLIENT_ID,
            password: PAYPAL_SECRET_KEY,
          },
        }
      );
  
      console.log(access_token);
  
      // make a request
      const response = await axios.post(
        `${PAYPAL_API}/v2/checkout/orders`,
        order,
        {
          headers: {
            Authorization: `Bearer ${access_token}`,
          },
        }
      );
  
      res.json(response.data);

    } catch (error) {
      console.log(error.message);
      return res.status(500).json("Something goes wrong");
    }
  };

  export const captureOrder = async (req, res) => {
    const { token } = req.query;
  
    try {
      const response = await axios.post(
        `${PAYPAL_API}/v2/checkout/orders/${token}/capture`,
        {},
        {
          auth: {
            username: PAYPAL_CLIENT_ID,
            password: PAYPAL_SECRET_KEY,
          },
        }
      );

      const startTime = Date.now()
      const endTime = startTime + (30*24*60*60*1000)

      const tokenLicense = await randomstring.generate(100);
      await Token.create({
        owner: req.user._id,
        token: tokenLicense,
        quality: 'WUBOT Plus',
        status: 'Online',
        startDate: startTime,
        endDate: endTime,
      })

      res.redirect("/dashboard");
  
    } catch (error) {
      console.log(error.message);
      return res.status(500).json({ message: "Internal Server error" });
    }
  };
  
  export const cancelPayment = (req, res) => {
    res.redirect("/pricing");
  };