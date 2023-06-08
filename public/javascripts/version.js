const urlRaw = 'https://waruniversebot.com/package.json'

document.addEventListener('DOMContentLoaded', loadVersions)

async function loadVersions () {
  try {
    const botVersion = document.querySelector('#botVersion')
    const imagesVersion = document.querySelector('#imagesVersion')
    const supportVersion = document.querySelector('#supportVersion')
    const url = await fetch(urlRaw)
    const responseJson = await url.json()
    botVersion.textContent = `${responseJson.lastVersion}`
    imagesVersion.textContent = `${responseJson.imagesVersion}`
    supportVersion.textContent = `${responseJson.supportVersion}`
  } catch (error) {
    const botVersion = document.querySelector('#botVersion')
    const imagesVersion = document.querySelector('#imagesVersion')
    const supportVersion = document.querySelector('#supportVersion')
    botVersion.textContent = 'Failed to sync version'
    imagesVersion.textContent = 'Failed to sync version'
    supportVersion.textContent = 'Failed to sync version'
  }
}
