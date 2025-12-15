const list = document.getElementById("taskList")
const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")

list.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete")) {
        event.target.parentElement.remove()
    }
})

addBtn.addEventListener("click", function() {
  const text = input.value.trim()
  if (text === "") return

  const li = document.createElement("li")
  li.innerHTML = `${text} <button class="delete">Delete</button>`

  list.appendChild(li)
  input.value = ""
})