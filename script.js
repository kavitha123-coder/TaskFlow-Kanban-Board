
// ===================================
// TASKFLOW - WEEK 2
// Add, Move and Delete Tasks
// ===================================


// 1. Store all tasks in an array

const tasks = [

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


// 2. Get HTML elements

const taskForm = document.getElementById("addTaskForm");

const taskTitle = document.getElementById("taskTitle");

const taskPriority = document.getElementById("taskPriority");

const taskBoard = document.getElementById("taskBoard");


// 3. Define column order

const statuses = ["todo", "doing", "done"];


// 4. Render function

function render() {

    // Clear all task lists
    document.querySelectorAll(".task-list").forEach(list => {
        list.innerHTML = "";
    });

    // Display tasks in their correct columns
    tasks.forEach(task => {

        const column = document.querySelector(
            `[data-status="${task.status}"]`
        );

        const taskList = column.querySelector(".task-list");

        // Create task card
        const card = document.createElement("article");
        card.className = "task-card";
        card.dataset.id = task.id;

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

    // Update board
    render();

});


// 8. Initial board display

render();
