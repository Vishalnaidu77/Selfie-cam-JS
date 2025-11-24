const html = document.querySelector("html")
const htmlBody = document.querySelector("body")
let toggle = document.querySelector("input")

const currentTheme = html.getAttribute("data-theme")



toggle.addEventListener("change", () => {
    currentTheme === "dark"
    ? (
        html.setAttribute("data-theme", "light"),
        htmlBody.style.backgroundColor = "#fff",
        htmlBody.style.color = "#111",
        console.log(currentTheme)
        
    )
    : (
        html.setAttribute("data-theme", "dark"),
        htmlBody.style.backgroundColor = "#111",
        htmlBody.style.color = "#fff",
        console.log(currentTheme)
    )
})
