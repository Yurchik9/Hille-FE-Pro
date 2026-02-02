"use strict";

require("bootstrap/dist/css/bootstrap.min.css");
var _bootstrap = require("bootstrap");
var _sweetalert = _interopRequireDefault(require("sweetalert2"));
require("./style.css");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var list = document.getElementById("taskList");
var input = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var modalEl = document.getElementById("taskModal");
var modalText = document.getElementById("modalText");
var modal = new _bootstrap.Modal(modalEl);
var STORAGE_KEY = "tasks_simple";
var tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
render();
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function createTaskItem(task, index) {
  var li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  var left = document.createElement("div");
  left.className = "d-flex align-items-center gap-2";
  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input m-0";
  checkbox.checked = task.done;
  var span = document.createElement("span");
  span.textContent = task.text;
  span.className = "task-text";
  if (task.done) span.classList.add("done");
  span.addEventListener("click", function () {
    modalText.textContent = task.text;
    modal.show();
  });
  checkbox.addEventListener("change", function () {
    tasks[index].done = checkbox.checked;
    save();
    render();
  });
  left.append(checkbox, span);
  var delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "btn btn-outline-danger btn-sm";
  delBtn.addEventListener("click", function () {
    _sweetalert.default.fire({
      title: "Видалити задачу?",
      text: task.text,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Так",
      cancelButtonText: "Ні"
    }).then(function (result) {
      if (result.isConfirmed) {
        tasks.splice(index, 1);
        save();
        render();
        _sweetalert.default.fire({
          icon: "success",
          title: "Видалено",
          timer: 800,
          showConfirmButton: false
        });
      }
    });
  });
  li.append(left, delBtn);
  return li;
}
function render() {
  list.innerHTML = "";
  for (var i = 0; i < tasks.length; i++) {
    var li = createTaskItem(tasks[i], i);
    list.appendChild(li);
  }
}
function addTask() {
  var text = input.value.trim();
  if (text === "") return;
  tasks.push({
    text: text,
    done: false
  });
  input.value = "";
  save();
  render();
  _sweetalert.default.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Додано",
    showConfirmButton: false,
    timer: 1000
  });
}
addBtn.addEventListener("click", addTask);
//# sourceMappingURL=main.js.map