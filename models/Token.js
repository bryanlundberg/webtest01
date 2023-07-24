const { Schema, model } = require('mongoose')

const tokenSchema = new Schema(
  {
    owner: {
      type: String,
      required: true
    },
    startDate: {
      type: Number
    },
    endDate: {
      type: Number
    },
    token: {
      type: String,
      required: true
    },
    quality: {
      type: String,
      required: true
    },
    hwid: {
      type: String,
      default: ''
    },
    totalCollections: {
      type: Number,
      default: 0
    },
    totalKilledNPC: {
      type: Number,
      default: 0
    },
    resourcesCollected: { // will need JSON stringify - parse
      type: String,
      default: '[{"name":"Bonus-box","amount":0},{"name":"Cerium","amount":0},{"name":"Mercury","amount":0},{"name":"Erbium","amount":0},{"name":"Piritid","amount":0},{"name":"Cargo-box","amount":0}]'
    },
    npcKilled: { // will need JSON stringify - parse
      type: String,
      default: '[{"name":"Hydro","amount":0},{"name":"Jenta","amount":0},{"name":"Mali","amount":0},{"name":"Plarion","amount":0},{"name":"Motron","amount":0},{"name":"Xeon","amount":0},{"name":"Bangoliour","amount":0},{"name":"Zavientos","amount":0},{"name":"Magmius","amount":0},{"name":"Raider","amount":0},{"name":"Pyramid-G1","amount":0},{"name":"Piramid-G2","amount":0}]'
    },
    totalStats: {
      type: String,
      default: '{"userPlt":0,"userBtc":0,"userExp":0,"userHnr":0}'
    }
  },
  {
    timestamps: true
  }
)

tokenSchema.virtual('status').get(function () {
  const actualDate = Date.now()
  return actualDate <= this.endDate
})

tokenSchema.virtual('timeLeft').get(function () {
  const actualDate = Date.now()
  const time = this.endDate - actualDate
  if (time <= 0) return 0
  if (time >= 0) return convertMS(time)
})

tokenSchema.virtual('startTime').get(function () {
  return convertDate(this.startDate)
})

tokenSchema.virtual('endTime').get(function () {
  return convertDate(this.endDate)
})

function convertMS (ms) {
  const sec = Math.floor(ms / 1000)
  const min = Math.floor(sec / 60)
  const hr = Math.floor(min / 60)
  const day = Math.floor(hr / 24)
  const rSec = sec % 60
  const rMin = min % 60
  const rHr = hr % 24
  return `${day}d ${rHr}h ${rMin}min`
}

function convertDate (ms) {
  const date = new Date(ms)
  let day = date.getDate()
  let month = date.getMonth() + 1
  let year = date.getFullYear() % 100
  day = (day < 10) ? '0' + day : day
  month = (month < 10) ? '0' + month : month
  year = (year < 10) ? '0' + year : year
  return day + '/' + month + '/' + year
}

module.exports = model('Token', tokenSchema)
