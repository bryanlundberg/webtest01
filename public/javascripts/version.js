const urlRaw = 'https://waruniversebot.com/package.json'

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const url = await fetch(urlRaw)
    const responseJson = await url.json()
    document.querySelector('#botVersion').textContent = `${responseJson.lastVersion}`
    document.querySelector('#imagesVersion').textContent = `${responseJson.imagesVersion}`
    document.querySelector('#supportVersion').textContent = `${responseJson.supportVersion}`
    document.querySelector('#lastUpdateVersion').textContent = `${responseJson.lastUpdateVersion}`
    document.querySelector('#changelogModal').textContent = `WUBOT Update - Version ${responseJson.lastVersion}`
  } catch (error) {
    const botVersion = document.querySelector('#botVersion')
    const imagesVersion = document.querySelector('#imagesVersion')
    const supportVersion = document.querySelector('#supportVersion')
    const lastUpdateVersion = document.querySelector('#lastUpdateVersion')
    const changelogModal = document.querySelector('#changelogModal')
    botVersion.textContent = 'Failed to sync version'
    imagesVersion.textContent = 'Failed to sync version'
    supportVersion.textContent = 'Failed to sync version'
    lastUpdateVersion.textContent = 'Failed to sync with server'
    changelogModal.textContent = '??.??.??'
  }
})
