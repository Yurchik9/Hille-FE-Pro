const imgs = 9
const random = Math.floor(Math.random() * imgs) + 1

document.getElementById("randomImg").src = `images/${random}.jpg`