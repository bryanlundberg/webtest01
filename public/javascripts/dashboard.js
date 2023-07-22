const secondaryPanel = () => {
  const tokenForm = document.querySelector('#giveToken')
  if (tokenForm) {
    tokenForm.addEventListener('submit', async (e) => {
      const idUser = document.querySelector('#discordId').value
      const duration = document.querySelector('#durationToken').value
      const url = new URL(window.location.href)
      await fetch(`${url.origin}/payment/custom/${idUser}/${duration}`, { method: 'POST' })
    })
  }
}

const getUserTokens = async () => {
  const url = new URL(window.location.href)
  const request = await fetch(`${url}/tokens`, { method: 'POST' })
  if (!request.ok) throw new Error('Error getting tokenList')
  const tokenList = await request.json()
  return tokenList
}

const renderOptionsList = (tokens) => {
  const tokenListNode = document.querySelector('#token-list')
  tokens.forEach(element => {
    const option = document.createElement('option')
    option.textContent = `[${element.status === true ? 'Active' : 'Expired'}] - ${element.token.substring(0, 8)}`
    option.value = `${element.token}`
    tokenListNode.appendChild(option)
  })
}

const updateToken = (tokens) => {
  const choosedToken = document.querySelector('#token-list')

  for (let i = 0; i < tokens.length; i++) {
    if (choosedToken.value === tokens[i].token) {
      document.querySelector('#token-header').textContent = `${tokens[i].quality} - ${tokens[i].timeLeft} [${tokens[i].startTime} - ${tokens[i].endTime}]`
      document.querySelector('#input-string-token').value = `${tokens[i].token}`
      document.querySelector('#total-npc').textContent = `${tokens[i].totalKilledNPC}`
      document.querySelector('#total-collectables').textContent = `${tokens[i].totalCollections}`
      const stats = JSON.parse(tokens[i].totalStats)
      document.querySelector('#total-exp').textContent = `${stats.userExp.toLocaleString()}`
      document.querySelector('#total-hnr').textContent = `${stats.userHnr.toLocaleString()}`
      document.querySelector('#total-plt').textContent = `${stats.userPlt.toLocaleString()}`
      document.querySelector('#total-btc').textContent = `${stats.userBtc.toLocaleString()}`
      document.querySelector('#total-mined').textContent = `$${(0.0017 * (stats.userPlt)).toFixed(2)}`
    }
  }
}

const initializeTooltips = () => {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
  const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new window.bootstrap.Tooltip(tooltipTriggerEl))
}

const clipboard = () => {
  const stringToken = document.querySelector('#input-string-token')
  navigator.clipboard.writeText(stringToken.value)
  const tooltip = window.bootstrap.Tooltip.getInstance('#copy-button')
  tooltip.setContent({ '.tooltip-inner': 'Copied' })
  document.querySelector('#copy-icon').classList.remove('bi', 'bi-clipboard')
  document.querySelector('#copy-icon').classList.add('bi', 'bi-check2')
  setTimeout(() => {
    tooltip.setContent({ '.tooltip-inner': 'Copy to clipboard' })
    document.querySelector('#copy-icon').classList.remove('bi', 'bi-check2')
    document.querySelector('#copy-icon').classList.add('bi', 'bi-clipboard')
  }, 800)
}

const refresh = async () => {
  const stringToken = document.querySelector('#input-string-token')
  const tooltip = window.bootstrap.Tooltip.getInstance('#refresh-button')
  tooltip.setContent({ '.tooltip-inner': 'Refreshing...' })
  const url = window.location.href
  const request = await fetch(`${url}/refresh/${stringToken.value}`, { method: 'POST' })
  if (!request.ok) tooltip.setContent({ '.tooltip-inner': 'Something fail, try again' })
  const response = await request.json()
  if (response.completed) tooltip.setContent({ '.tooltip-inner': 'Completed!' })
  setTimeout(() => {
    tooltip.setContent({ '.tooltip-inner': 'Refresh' })
  }, 1500)
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    secondaryPanel()
    const tokens = await getUserTokens()
    console.log(tokens)
    renderOptionsList(tokens)
    updateToken(tokens)
    document.querySelector('#token-list').addEventListener('change', () => updateToken(tokens))
    document.querySelector('#copy-button').addEventListener('click', () => clipboard())
    document.querySelector('#refresh-button').addEventListener('click', async () => await refresh())
    initializeTooltips()
  } catch (error) {
    console.log(error)
  }
})
