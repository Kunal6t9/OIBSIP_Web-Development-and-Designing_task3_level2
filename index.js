const inputBox = document.getElementById("input-box");
const button = document.querySelector("button");
const listContainer = document.getElementById("list-container");

// Add task 
button.addEventListener("click", addTask);

inputBox.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const task = inputBox.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerText = task;

  const span = document.createElement("span");
  span.innerText = "x";
  li.appendChild(span);

  listContainer.appendChild(li);

  inputBox.value = "";
}

// Handle checking and deleting
listContainer.addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});


