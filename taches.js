const form = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskTitle = taskInput.value;

  const taskItem = document.createElement("li");
  taskItem.textContent = taskTitle + " ";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Supprimer";
  deleteButton.type = "button";

  deleteButton.addEventListener("click", function () {
    taskList.removeChild(taskItem);
  });

  taskItem.appendChild(deleteButton);
  taskList.appendChild(taskItem);

  taskInput.value = "";
});