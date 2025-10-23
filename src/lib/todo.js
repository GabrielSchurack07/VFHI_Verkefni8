import { el, empty } from "./elements.js";

/**
 * @param {HTMLElement} item
 * @param {boolean} isShown
 * @returns {void}
 */
export function toggleTodoItemStatus(item) {
  const todolist = item.closest(".todo-list");
  const checkbox = item.querySelector("input[type=checkbox]");
  const checked = checkbox.checked;

  const isShown = todolist.dataset.finished === "shown";

  if (checked) {
    item.classList.add("finished");
    if (!isShown) item.classList.add("hidden");
  } 
  else {
    item.classList.remove("finished", "hidden");
  }
}


/**
 * @param {HTMLElement} item
 * @returns {void}
 */
export function removeTodoItem(item) {
  item.remove();
}

/**
 * @param {HTMLElement} todolist
 * @return {boolean}
 */
export function toggleFinished(todolist) {
  const list = todolist.querySelector(".list");
  const button = todolist.querySelector(".toggle-finished");
  const isShown = todolist.dataset.finished === "shown";

  const newState = isShown ? "hidden" : "shown";
  todolist.dataset.finished = newState;

  button.textContent = newState === "shown" ? "Fela kláruð atriði" : "Sýna kláruð atriði";

  list.querySelectorAll(".finished").forEach((li) => {
    li.classList.toggle("hidden", newState === "hidden");
  });

  return newState === "shown";
}

/**
 * @param {HTMLElement} todolist
 * @return {void}
 */
export function clearList(todolist) {
  if (window.confirm("Ertu viss um að þú viljir hreinsa allan listann?")) {
    const list = todolist.querySelector(".list");
    empty(list);
    updateStats(todolist);
    checkListState(todolist);
  }
}

/**
 * @param {Element | null} todolist
 * @return {void}
 */
export function updateStats(todolist) {
  if (!todolist) return;

  const list = todolist.querySelector(".list");
  const items = list.querySelectorAll("li");
  const finishedCount = list.querySelectorAll("li.finished").length;
  const unfinishedCount = items.length - finishedCount;

  const stats = todolist.querySelector(".stats");
  const finishedEl = stats.querySelector("span.finished");
  const unfinishedEl = stats.querySelector("span.unfinished");

  if (finishedEl) finishedEl.textContent = finishedCount.toString();
  if (unfinishedEl) unfinishedEl.textContent = unfinishedCount.toString();
}

/**
 * @param {HTMLElement} todolist
 * @param {string} text
 * @return {void}
 */
export function createTodoItem(todolist, text) {
  const list = todolist.querySelector(".list");

  const checkbox = el("input", {
    type: "checkbox",
    change: () => {
      toggleTodoItemStatus(item);
      updateStats(todolist);
      checkListState(todolist);
    },
  });

  const label = el("label", {}, checkbox, el("span", { class: "item" }, text));

  const removeButton = el(
  "button",
  {
    title: "Fjarlægja atriði",
    click: () => {
      if (window.confirm("Ertu viss um að þú viljir eyða þessu atriði?")) {
        removeTodoItem(item);
        updateStats(todolist);
        checkListState(todolist);
      }
    },
  },
  "🗑️");

  const item = el("li", {}, label, removeButton);
  list.appendChild(item);

  updateStats(todolist);
  checkListState(todolist);
}

/**
 * @param {HTMLElement} todolist
 * @return {void}
 */
export function checkListState(todolist) {
  const list = todolist.querySelector(".list");
  const emptyEl = todolist.querySelector(".empty");
  const items = list.querySelectorAll("li:not(.hidden)");

  if (items.length === 0) {
    list.classList.add("hidden");
    emptyEl.classList.remove("hidden");
  } 
  else {
    list.classList.remove("hidden");
    emptyEl.classList.add("hidden");
  }
}