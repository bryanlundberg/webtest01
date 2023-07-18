
document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.theme) localStorage.theme = 'light'
  const htmlTheme = document.querySelector('html')
  htmlTheme.setAttribute('data-bs-theme', localStorage.theme)
  const iconTheme = document.querySelector('#iconTheme')
  iconTheme.addEventListener('click', () => {
    console.log('click', localStorage.theme, htmlTheme)
    if (localStorage.theme === 'light') {
      localStorage.theme = 'dark'
      htmlTheme.setAttribute('data-bs-theme', 'dark')
      iconTheme.classList = "mx-2 text-bg-dark d-block bi bi-brightness-high-fill"
      return
    }
    if (localStorage.theme === 'dark') {
      localStorage.theme = 'light'
      htmlTheme.setAttribute('data-bs-theme', 'light')
      iconTheme.classList = "mx-2 text-bg-dark d-block bi bi-moon-stars-fill"
      return
    }
  })
})

function changeTheme() {

}
