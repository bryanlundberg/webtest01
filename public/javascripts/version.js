const url = window.location.origin

const syncNews = async () => {
  const request = await (await fetch(`${url}/news.txt`)).text()
  document.querySelector('#news-body').innerHTML = request
}

const syncVersionInfo = async () => {
  try {
    const data = await (await fetch(`${url}/package.json`)).json()
    document.querySelector('#botVersion').textContent = `${data.lastVersion}`
    document.querySelector('#imagesVersion').textContent = `${data.imagesVersion}`
    document.querySelector('#supportVersion').textContent = `${data.supportVersion}`
    document.querySelector('#lastUpdateVersion').textContent = `${data.lastUpdateVersion}`
    document.querySelector('#changelogModal').textContent = `WUBOT Update - Version ${data.lastVersion}`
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
    changelogModal.textContent = 'Update - Version ??.??.??'
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await syncVersionInfo()
    await syncNews()
  } catch (error) {
    console.log(error)
  }
})
