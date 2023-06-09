
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

const buttonsCopy = document.querySelectorAll('.button-copy')
const buttonsRefresh = document.querySelectorAll('.button-refresh')
const inputs = document.querySelectorAll('.input-string-token')

for (let x = 0; x < buttonsCopy.length; x++) {
  buttonsCopy[x].addEventListener('click', (e) => {
    navigator.clipboard.writeText(inputs[x].value)
    const tooltip = bootstrap.Tooltip.getInstance(`#b_${x}`)
    tooltip.setContent({ '.tooltip-inner': 'Copied' })
    setTimeout(() => {
      tooltip.setContent({ '.tooltip-inner': 'Copy to clipboard' })
    }, 800)
  })
}

for (let j = 0; j < buttonsRefresh.length; j++) {
  buttonsRefresh[j].addEventListener('click', async (e) => {
    const tooltip = bootstrap.Tooltip.getInstance(`#r_${j}`)
    tooltip.setContent({ '.tooltip-inner': 'Refreshing...' })
    const url = window.location.href
    const request = await fetch(`${url}/refresh/${inputs[j].value}`, { method: 'POST' })
    if (!request.ok) tooltip.setContent({ '.tooltip-inner': 'Something fail, try again' })
    const response = await request.json()
    if (response.completed) tooltip.setContent({ '.tooltip-inner': 'Completed!' })
    setTimeout(() => {
      tooltip.setContent({ '.tooltip-inner': 'Refresh' })
    }, 1500)
  })
}

const tokenForm = document.querySelector('#giveToken')
if (tokenForm) {
  tokenForm.addEventListener('submit', async (e) => {
    const idUser = document.querySelector('#discordId').value
    const duration = document.querySelector('#durationToken').value
    const url = new URL(window.location.href)

    await fetch(`${url.origin}/payment/custom/${idUser}/${duration}`, { method: 'POST' })
  })
}
