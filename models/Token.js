const { Schema, model } = require("mongoose");

const tokenSchema = new Schema(
  {
    owner: {
      type: String,
      required: true,
    },
    startDate: {
      type: Number,
    },
    endDate: {
        type: Number,
    },
    token: {
        type: String,
        required: true,
      },
    quality: {
      type: String,
      required: true,
    },
    hwid: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true,
  }
);

tokenSchema.virtual("status").get(function () {
  const actualDate = Date.now()
  return actualDate <= this.endDate
});

tokenSchema.virtual("timeLeft").get(function () {
  const actualDate = Date.now()
  const time = this.endDate - actualDate
  if (time <= 0) return 0
  if (time >= 0) return convertMS(time)
});

tokenSchema.virtual("startTime").get(function () {
  return convertDate(this.startDate)
});

tokenSchema.virtual("endTime").get(function () {
  return convertDate(this.endDate)
});

function convertMS(ms) {
  const sec = Math.floor(ms / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  const rSec = sec % 60;
  const rMin = min % 60;
  const rHr = hr % 24;
  return `${day}d ${rHr}h ${rMin}min`
}

function convertDate(ms) {
  let date = new Date(ms);
  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear() % 100;
  day = (day < 10) ? '0' + day : day;
  month = (month < 10) ? '0' + month : month;
  year = (year < 10) ? '0' + year : year;
  return day + '/' + month + '/' + year;
}

module.exports = model("Token", tokenSchema);