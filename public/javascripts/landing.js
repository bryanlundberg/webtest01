// select all .project elements except the first one
const projects = document.querySelectorAll(".hide-for-fade-in");

projects.forEach(function(project) {
    window.addEventListener("scroll", function() {
      let scroll = window.scrollY;
      if (scroll > project.offsetTop - 800) {
        project.classList.add("fade-in");
      }
    });
  });