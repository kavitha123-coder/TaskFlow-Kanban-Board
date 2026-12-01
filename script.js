
// ===================================
// TASKFLOW - WEEK 2
// Add, Move and Delete Tasks
// ===================================


// 1. Store all tasks in an array

let tasks = [

    {
        id: 1,
        title: "Learn HTML",
        priority: "high",
        status: "todo"
    },

    {
        id: 2,
        title: "Practice CSS",
        priority: "medium",
        status: "todo"
    },

    {
        id: 3,
        title: "Create Portfolio",
        priority: "high",
        status: "doing"
    },

    {
        id: 4,
        title: "Learn Flexbox",
        priority: "low",
        status: "doing"
    },

    {
        id: 5,
        title: "Install VS Code",
        priority: "low",
        status: "done"
    },

    {
        id: 6,
        title: "Create Project Folder",
        priority: "medium",
        status: "done"
    }

];
// Week 3 - Load tasks from localStorage

const savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
} else {
    tasks = [
        ...tasks
    ];
}
// Week 3 - Save tasks to localStorage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 2. Get HTML elements

const taskForm = document.getElementById("addTaskForm");

const taskTitle = document.getElementById("taskTitle");

const taskPriority = document.getElementById("taskPriority");

const taskBoard = document.getElementById("taskBoard");

const searchTasks = document.getElementById("searchTasks");

const importTasksBtn = document.getElementById("importTasksBtn");

const importMessage = document.getElementById("importMessage");


// 3. Define column order

const statuses = ["todo", "doing", "done"];


// 4. Render function

function render() {

    // Clear all task lists
    document.querySelectorAll(".task-list").forEach(list => {
        list.innerHTML = "";
    });

    // Display tasks in their correct columns
    const searchText = searchTasks.value.toLowerCase().trim();

const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchText)
);

filteredTasks.forEach(task => {

        const column = document.querySelector(
            `[data-status="${task.status}"]`
        );

        const taskList = column.querySelector(".task-list");

        // Create task card
        const card = document.createElement("article");
        card.className = "task-card";
        card.dataset.id = task.id;
        // Week 4: Enable drag and drop
        card.draggable = true;

        // Task title
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Priority label
        const priority = document.createElement("span");
        priority.className = `priority priority-${task.priority}`;
        priority.textContent =
            task.priority.charAt(0).toUpperCase() +
            task.priority.slice(1);

        // Action buttons
        const actions = document.createElement("div");
        actions.className = "task-actions";

        const currentIndex = statuses.indexOf(task.status);

        // Move Left button
        const moveLeft = document.createElement("button");
        moveLeft.type = "button";
        moveLeft.className = "move-btn";
        moveLeft.textContent = "← Move Left";
        moveLeft.dataset.action = "left";
        moveLeft.disabled = currentIndex === 0;

        // Move Right button
        const moveRight = document.createElement("button");
        moveRight.type = "button";
        moveRight.className = "move-btn";
        moveRight.textContent = "Move Right →";
        moveRight.dataset.action = "right";
        moveRight.disabled = currentIndex === statuses.length - 1;

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        // Add buttons to actions
        actions.append(moveLeft, moveRight, deleteButton);

        // Add elements to card
        card.append(title, priority, actions);

        // Add card to column
        taskList.appendChild(card);

    });


    // 5. Update column counts

    document.querySelectorAll(".column").forEach(column => {

        const status = column.dataset.status;

        const count = tasks.filter(
            task => task.status === status
        ).length;

        column.querySelector(".column-count").textContent = count;

        // Show message when column is empty
        const taskList = column.querySelector(".task-list");

        if (count === 0) {

            const message = document.createElement("p");
            message.className = "empty-message";
            message.textContent = "No tasks yet";

            taskList.appendChild(message);

        }

    });

}


// 6. Add new task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();

    const priority = taskPriority.value;

    // Reject empty task titles
    if (title === "") {

        alert("Please enter a task name!");

        taskTitle.focus();

        return;

    }

    // Create new task
    const newTask = {

        id: Date.now(),

        title: title,

        priority: priority,

        status: "todo"

    };

    // Add task to array
    tasks.push(newTask);
    saveTasks();

    // Clear input
    taskTitle.value = "";

    taskPriority.value = "medium";

    // Update board
    render();

});


// 7. Event delegation for Move and Delete

taskBoard.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    // Ignore clicks outside action buttons
    if (!button || !taskBoard.contains(button)) {
        return;
    }

    const card = button.closest(".task-card");

    const taskId = Number(card.dataset.id);

    const action = button.dataset.action;

    // Find task in array
    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }


    // Delete task
    if (action === "delete") {

        const confirmed = confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (confirmed) {

            const index = tasks.findIndex(
                item => item.id === taskId
            );

            tasks.splice(index, 1);
            saveTasks();

            render();

        }

        return;

    }



    // Move task between columns
    const currentIndex = statuses.indexOf(task.status);

    if (action === "left" && currentIndex > 0) {

        task.status = statuses[currentIndex - 1];

    }

    else if (
        action === "right" &&
        currentIndex < statuses.length - 1
    ) {

        task.status = statuses[currentIndex + 1];

    }
    // WEEK 4: Announce keyboard task movement

if (action === "left" || action === "right") {
  const announcement = document.getElementById("taskAnnouncement");

  if (announcement) {
    announcement.textContent =
      `Task moved to ${task.status} column`;
  }
}

    // Update board
    saveTasks();
    render();

});
// WEEK 4: DRAG AND DROP FUNCTIONALITY

taskBoard.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".task-card");

  if (!card) return;

  event.dataTransfer.setData("text/plain", card.dataset.id);
  event.dataTransfer.effectAllowed = "move";

  card.classList.add("dragging");
});

taskBoard.addEventListener("dragover", (event) => {
  const column = event.target.closest(".column");

  if (!column) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
});

taskBoard.addEventListener("dragenter", (event) => {
  const column = event.target.closest(".column");

  if (!column) return;

  event.preventDefault();
  column.classList.add("drag-over");
});

taskBoard.addEventListener("dragleave", (event) => {
  const column = event.target.closest(".column");

  if (!column) return;

  if (!column.contains(event.relatedTarget)) {
    column.classList.remove("drag-over");
  }
});

taskBoard.addEventListener("drop", (event) => {
  const column = event.target.closest(".column");

  if (!column) return;

  event.preventDefault();

  const taskId = event.dataTransfer.getData("text/plain");

  const task = tasks.find((task) => task.id == taskId);

  if (!task) return;

  task.status = column.dataset.status;
  // Announce task movement for screen readers
const announcement = document.getElementById("taskAnnouncement");

if (announcement) {
  announcement.textContent =
    `Task moved to ${column.dataset.status} column`;
}

  saveTasks();
  render();
});

taskBoard.addEventListener("dragend", () => {
  clearDragStyles();
});

function clearDragStyles() {
  document.querySelectorAll(".task-card").forEach((card) => {
    card.classList.remove("dragging");
  });

  document.querySelectorAll(".column").forEach((column) => {
    column.classList.remove("drag-over");
  });
}

// Week 3 - Import sample tasks

importTasksBtn.addEventListener("click", async function() {

    importMessage.textContent = "Loading tasks...";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        const importedTasks = data.map((item, index) => ({
            id: Date.now() + index,
            title: item.title,
            priority: "medium",
            status: item.completed ? "done" : "todo"
        }));

        tasks.push(...importedTasks);

        saveTasks();

        render();

        importMessage.textContent = "5 tasks imported successfully!";

    } catch (error) {

        importMessage.textContent =
            "Unable to import tasks. Please check your internet connection and try again.";

    }

});

// Week 3 - Live search

searchTasks.addEventListener("input", function() {
    render();
});


// 8. Initial board display

render();
