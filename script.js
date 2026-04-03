document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle")
  const navLinks = document.getElementById("navLinks")
  const themeToggle = document.getElementById("themeToggle")

  // MENU MOBILE
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })

  // DARK / LIGHT MODE
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light")

    if (document.body.classList.contains("light")) {
      localStorage.setItem("theme", "light")
      themeToggle.textContent = "☀️"
    } else {
      localStorage.setItem("theme", "dark")
      themeToggle.textContent = "🌙"
    }
  })

  // CARREGAR TEMA SALVO
  const savedTheme = localStorage.getItem("theme")

  if (savedTheme === "light") {
    document.body.classList.add("light")
    themeToggle.textContent = "☀️"
  }
})