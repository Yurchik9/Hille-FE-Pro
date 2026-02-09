import "bootstrap/dist/css/bootstrap.min.css"
import { Modal } from "bootstrap"
import Swal from "sweetalert2"
import "./style.scss"

const list = document.getElementById("taskList")
const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")

const modalEl = document.getElementById("taskModal")
const modalText = document.getElementById("modalText")
const modal = new Modal(modalEl)

const STORAGE_KEY = "tasks_simple"
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []

render()

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function createTaskItem(task, index) {
    const li = document.createElement("li")
    li.className = "list-group-item d-flex justify-content-between align-items-center"

    const left = document.createElement("div")
    left.className = "d-flex align-items-center gap-2"

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.className = "form-check-input m-0"
    checkbox.checked = task.done

    const span = document.createElement("span")
    span.textContent = task.text
    span.className = "task-text"
    if (task.done) span.classList.add("done")

    span.addEventListener("click", () => {
        modalText.textContent = task.text
        modal.show()
    })

    checkbox.addEventListener("change", () => {
        tasks[index].done = checkbox.checked
        save()
        render()
    })

    left.append(checkbox, span)

    const delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    delBtn.className = "btn btn-outline-danger btn-sm"

    delBtn.addEventListener("click", () => {
        Swal.fire({
            title: "Видалити задачу?",
            text: task.text,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Так",
            cancelButtonText: "Ні",
        }).then((result) => {
            if (result.isConfirmed) {
                tasks.splice(index, 1)
                save()
                render()

                Swal.fire({
                    icon: "success",
                    title: "Видалено",
                    timer: 800,
                    showConfirmButton: false,
                })
            }
        })
    })

    li.append(left, delBtn)
    return li
}

function render() {
    list.innerHTML = ""

    for (let i = 0; i < tasks.length; i++) {
        const li = createTaskItem(tasks[i], i)
        list.appendChild(li)
    }
}

function addTask() {
    const text = input.value.trim()
    if (text === "") return

    tasks.push({ text: text, done: false })
    input.value = ""
    save()
    render()

    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Додано",
        showConfirmButton: false,
        timer: 1000,
    })
}

addBtn.addEventListener("click", addTask)

