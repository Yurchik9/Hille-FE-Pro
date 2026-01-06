const list = document.getElementById("taskList")
const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

render()

function render() {
    list.innerHTML = ""

    tasks.forEach((task, index) => {
        const li = document.createElement("li")
        li.innerHTML = `
            <span class="${task.done ? 'done' : ''}" data-index="${index}">
                ${task.text}
            </span>
            <button class="delete" data-index="${index}">Delete</button>
        `
        list.appendChild(li)
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
}

addBtn.addEventListener("click", () => {
    const text = input.value.trim()
    if (!text) return

    tasks.push({ text, done: false })
    input.value = ""
    render()
})

list.addEventListener("click", (event) => {
    const index = event.target.dataset.index

    if (event.target.classList.contains("delete")) {
        tasks.splice(index, 1)
    }

    if (event.target.tagName === "SPAN") {
        tasks[index].done = !tasks[index].done
    }

    render()
})

