let link = ""

document.getElementById("btnEnter").addEventListener("click", () => {
    link = prompt("Enter link")
})
document.getElementById("btnVisit").addEventListener("click", () => {
    window.location.href = link
})