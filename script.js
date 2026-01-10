let taskBtn = document.querySelector("button");
let tskInp = document.querySelector("#taskInput");
let tasklst = document.getElementById("taskList");

function addTask() {
    const textType = tskInp.value.trim();
    if (textType === "") {
        return; // stop if input is empty
    }

    // Create list item
    let li = document.createElement("li");
    li.textContent = textType;
    li.classList.add("task-item");

    // ✅ Create delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.classList.add("delete-btn");

    // Delete functionality
    delBtn.addEventListener("click", () => {
        tasklst.removeChild(li);
        saveTasks(); // Save to localStorage after deletion
    });

    // Append delete button to li
    li.appendChild(delBtn);

    // Add li to list
    tasklst.appendChild(li);

    // Clear input
    tskInp.value = "";
}

taskBtn.addEventListener("click", addTask);
tskInp.addEventListener("keypress", function (event) {
    if (event.key === "Enter" && tskInp.value.trim() !== "") {
        addTask();
        saveTasks();
    }
});

// localStorage
// Save tasks to localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".task-item").forEach(li => {
        tasks.push(li.textContent.replace("❌", "").trim());
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        tskInp.value = task;
        addTask();
    });
}

// Call saveTasks after adding a task
taskBtn.addEventListener("click", () => {
    addTask();
    saveTasks();
});

// Load tasks on page load
loadTasks();