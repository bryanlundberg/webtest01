
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

const buttons = document.querySelectorAll('.btn.d-flex.align-items-center.justify-content-center.gap-2')
const inputs = document.querySelectorAll('input.form-control')

for (let x = 0; x < buttons.length; x++) {
    buttons[x].addEventListener('click', (e) => {
        navigator.clipboard.writeText(inputs[x].value)
    })
}


  