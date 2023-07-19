const tokenForm = document.querySelector('#giveToken')
if (tokenForm) {
  tokenForm.addEventListener('submit', async (e) => {
    const idUser = document.querySelector('#discordId').value
    const duration = document.querySelector('#durationToken').value
    const url = new URL(window.location.href)
    await fetch(`${url.origin}/payment/custom/${idUser}/${duration}`, { method: 'POST' })
  })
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

function updateToken (tokens) {
  const choosedToken = document.querySelector('#token-list')
  const stringToken = document.querySelector('#input-string-token')
  const headerToken = document.querySelector('#token-header')
  for (let i = 0; i < tokens.length; i++) {
    if (choosedToken.value === tokens[i].token) {
      headerToken.textContent = `${tokens[i].quality} - ${tokens[i].timeLeft} [${tokens[i].startTime} - ${tokens[i].endTime}]`
      stringToken.value = `${tokens[i].token}`
    }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const tokens = await getUserTokens()
    console.log(tokens)
    renderOptionsList(tokens)
    updateToken(tokens)
    document.querySelector('#token-list').addEventListener('change', () => {
      updateToken(tokens)
    })
  } catch (error) {
    console.log(error)
  }
})
