import {
  createTodoItem,
  toggleFinished,
  clearList,
  checkListState,
} from "./lib/todo.js";

/**
 * @param {HTMLElement} todolist
 */
function initialize(todolist) {
  const form = todolist.querySelector("form");
  const input = form.querySelector("input");
  const toggleButton = todolist.querySelector(".toggle-finished");
  const clearButton = todolist.querySelector(".clear-all");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text === "") return;

    createTodoItem(todolist, text);
    input.value = "";
  });

  toggleButton.addEventListener("click", () => {
    toggleFinished(todolist);
    checkListState(todolist);
  });

  clearButton.addEventListener("click", () => {
    clearList(todolist);
  });
}

const todoList = document.querySelector(".todo-list");
if (todoList && todoList instanceof HTMLElement) {
  initialize(todoList);
} 
else {
  console.error("no todo list found");
}