const { token } = require('morgan')
const Token = require('../models/Token')
const fetch = require('node-fetch')
const urlRaw = 'https://waruniversebot.com/package.json'

exports.verifyToken = async (req, res) => {
  try {
    const { tokenString, hwid } = req.params
    const { totalCollections, totalKilledNPC, resourcesCollected, npcKilled, totalStats } = req.body

    const token = await Token.findOne({ token: tokenString })

    if (!token) {
      throw new Error('Token not valid')
    }

    if (typeof (token.totalCollections) !== 'number') { // Just whatever to generate default values
      console.log('asdsds')
      token.totalCollections = 0
      token.totalKilledNPC = 0
      token.npcKilled = '[{"name":"Hydro","amount":0},{"name":"Jenta","amount":0},{"name":"Mali","amount":0},{"name":"Plarion","amount":0},{"name":"Motron","amount":0},{"name":"Xeon","amount":0},{"name":"Bangoliour","amount":0},{"name":"Zavientos","amount":0},{"name":"Magmius","amount":0},{"name":"Raider","amount":0},{"name":"Pyramid-G1","amount":0},{"name":"Piramid-G2","amount":0}]'
      token.resourcesCollected = '[{"name":"Bonus-box","amount":0},{"name":"Cerium","amount":0},{"name":"Mercury","amount":0},{"name":"Erbium","amount":0},{"name":"Piritid","amount":0},{"name":"Cargo-box","amount":0}]'
      token.totalStats = '{"userPlt":0,"userBtc":0,"userExp":0,"userHnr":0}'
      await token.save()
    } else {
      token.totalKilledNPC += totalKilledNPC
      token.totalCollections += totalCollections
      const resourcesCollectedParsed = JSON.parse(token.resourcesCollected)
      resourcesCollectedParsed.forEach((resource, index) => {
        console.log(resource.amount, resourcesCollected[index].amount, resource.amount += resourcesCollected[index].amount)
        resource.amount += resourcesCollected[index].amount
      })
      const npcKilledParsed = JSON.parse(token.npcKilled)
      npcKilledParsed.forEach((npc, index) => {
        npc.amount += npcKilled[index].amount
      })
      token.npcKilled = JSON.stringify(npcKilledParsed)
      token.resourcesCollected = JSON.stringify(resourcesCollectedParsed)

      const totalStatsParsed = JSON.parse(token.totalStats)
      totalStatsParsed.userPlt += totalStats.userPlt
      totalStatsParsed.userBtc += totalStats.userBtc
      totalStatsParsed.userExp += totalStats.userExp
      totalStatsParsed.userHnr += totalStats.userHnr

      token.totalStats = JSON.stringify(totalStatsParsed)
      await token.save()
    }

    if (token.hwid === '') {
      token.hwid = hwid
      await token.save()
    }

    const date = Date.now()
    const validity = token.endDate
    if (token.hwid !== hwid) return res.json({ correct: false, msg: 'Already in use' })
    if (date >= validity) return res.json({ correct: false, msg: 'Expired' })

    return res.json({ correct: true, msg: 'Active' })
  } catch (error) {
    res.json({ correct: false, msg: 'Not exist' })
  }
}

exports.changeTokenInUse = async (req, res) => {
  try {
    const { tokenString } = req.params
    const tokenStatus = await Token.findOneAndUpdate({ token: tokenString }, { hwid: '' })
    if (!tokenStatus) throw new Error('Not valid tokenString')
    console.log(tokenStatus)
    res.redirect('/dashboard')
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}

exports.verifyVersion = async (req, res) => {
  try {
    const { version } = req.params
    const requestCurrentVersion = await fetch(urlRaw, { method: 'POST' })
    const currentVersion = await requestCurrentVersion.json()
    if (!currentVersion.versions.includes(version)) throw new Error('Version is not correct')
    res.status(200).json({ correct: true })
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}
