document.addEventListener('DOMContentLoaded', () => {
  const theme = window.localStorage.getItem('theme')
  if (!theme) window.localStorage.setItem('theme', 'light')
  setTheme(false)
  document.querySelector('#iconTheme').addEventListener('click', () => setTheme(true))
})

const setTheme = (toggled = false) => {
  if (toggled && window.localStorage.getItem('theme') === 'light') {
    window.localStorage.setItem('theme', 'dark')
  } else if (toggled && window.localStorage.getItem('theme') === 'dark') {
    window.localStorage.setItem('theme', 'light')
  }

  const theme = window.localStorage.getItem('theme')
  const htmlTheme = document.querySelector('html')
  const iconTheme = document.querySelector('#iconTheme')

  if (theme === 'light') {
    htmlTheme.setAttribute('data-bs-theme', 'light')
    iconTheme.classList.remove("bi", "bi-moon-stars-fill", "text-info")
    iconTheme.classList.add('bi', 'bi-brightness-high-fill', 'text-warning')
  }

  if (theme === 'dark') {
    htmlTheme.setAttribute('data-bs-theme', 'dark')
    iconTheme.classList.remove("bi", "bi-brightness-high-fill", "text-warning")
    iconTheme.classList.add("bi", "bi-moon-stars-fill", "text-info")
    return
  }
}
