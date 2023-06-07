// select all .project elements except the first one
const projects = document.querySelectorAll('.hide-for-fade-in')

projects.forEach(function (project) {
  window.addEventListener('scroll', function () {
    const scroll = window.scrollY
    if (scroll > project.offsetTop - 800) {
      project.classList.add('fade-in')
    }
  })
})

document.addEventListener('DOMContentLoaded', function () {
  const video = document.getElementById('intro')
  video.volume = 0.25
})
