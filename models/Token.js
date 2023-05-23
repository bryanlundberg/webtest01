const { Schema, model } = require("mongoose");

const tokenSchema = new Schema(
  {
    owner: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
        type: Date,
    },
    token: {
        type: String,
        required: true,
      },
    quality: {
      type: String,
      required: true,
    },
    status: {
        type: String,
        required: true,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = model("Token", tokenSchema);