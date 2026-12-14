
const API_URL = "/api/tasks";

let tasks = [];
let editingTaskId = null;

// Load all tasks from MongoDB
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        tasks = await response.json();

        displayTasks();
        updateDashboard();

    } catch (error) {
        document.getElementById("taskList").innerHTML =
            `<p class="loading">Unable to load tasks. Please check server connection.</p>`;

        console.error(error);
    }
}

// Update Dashboard Statistics and Progress
function updateDashboard() {

    const total = tasks.length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    // Update task counts
    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressTasks").textContent = inProgress;

    document.getElementById("completedTasks").textContent = completed;

    // Calculate completion percentage
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Update percentage text
    document.getElementById("completionPercentage").textContent =
        percentage + "%";

    // Update progress bar
    document.getElementById("progressFill").style.width =
        percentage + "%";

    // Update progress message
    document.getElementById("progressMessage").textContent =
        total === 0
            ? "Start adding your tasks!"
            : `${completed} out of ${total} tasks completed`;
}

// Escape HTML
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Display Tasks with Search and Filters
function displayTasks() {

    const taskList = document.getElementById("taskList");

    const searchValue = document.getElementById("searchInput").value.toLowerCase();

    const statusValue = document.getElementById("statusFilter").value;

    const priorityValue = document.getElementById("priorityFilter").value;

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(searchValue) ||
            (task.description || "").toLowerCase().includes(searchValue);

        const matchesStatus =
            statusValue === "All" || task.status === statusValue;

        const matchesPriority =
            priorityValue === "All" || task.priority === priorityValue;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML =
            `<p class="loading">No tasks found. Add a new task!</p>`;

        return;
    }

    taskList.innerHTML = filteredTasks.map(task => `

        <div class="task-card">

            <div class="task-info">

                <h3>${escapeHTML(task.title)}</h3>

                <p>${escapeHTML(task.description || "No description")}</p>

                <div class="task-meta">

                    <span class="status ${task.status.replace(" ", "-").toLowerCase()}">
                        ${escapeHTML(task.status)}
                    </span>

                    <span class="priority ${task.priority.toLowerCase()}">
                        ${escapeHTML(task.priority)} Priority
                    </span>

                    <span class="due-date">
                        Due: ${task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString()
                            : "Not set"}
                    </span>

                </div>

                <div class="quick-status">

                    <label>Update Status:</label>

                    <select class="status-select" data-id="${task._id}">

                        <option value="Pending"
                            ${task.status === "Pending" ? "selected" : ""}>
                            Pending
                        </option>

                        <option value="In Progress"
                            ${task.status === "In Progress" ? "selected" : ""}>
                            In Progress
                        </option>

                        <option value="Completed"
                            ${task.status === "Completed" ? "selected" : ""}>
                            Completed
                        </option>

                    </select>

                </div>

            </div>

            <div class="task-actions">

                <button class="edit-btn"
                    data-action="edit"
                    data-id="${task._id}">
                    Edit
                </button>

                <button class="delete-btn"
                    data-action="delete"
                    data-id="${task._id}">
                    Delete
                </button>

            </div>

        </div>

    `).join("");
}

// Open Task Form
function openTaskForm() {

    editingTaskId = null;

    document.getElementById("taskForm").reset();

    document.getElementById("modalTitle").textContent =
        "Create New Task";

    document.querySelector(".submit-btn").textContent =
        "Save Task";

    document.getElementById("taskModal").style.display =
        "flex";
}

// Close Task Form
function closeTaskForm() {

    document.getElementById("taskModal").style.display =
        "none";

    editingTaskId = null;
}

// Create or Update Task
document.getElementById("taskForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const taskData = {

            title: document.getElementById("title").value.trim(),

            description: document.getElementById("description").value.trim(),

            priority: document.getElementById("priority").value,

            status: document.getElementById("status").value,

            dueDate: document.getElementById("dueDate").value || null

        };

        try {

            const url = editingTaskId
                ? `${API_URL}/${editingTaskId}`
                : API_URL;

            const method = editingTaskId ? "PUT" : "POST";

            const response = await fetch(url, {

                method: method,

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(taskData)

            });

            if (!response.ok) {
                throw new Error("Unable to save task");
            }

            alert(
                editingTaskId
                    ? "Task updated successfully!"
                    : "Task created successfully!"
            );

            closeTaskForm();

            await loadTasks();

        } catch (error) {

            alert(error.message);

            console.error(error);
        }
    }
);

// Edit Task
async function editTask(id) {

    const task = tasks.find(item => item._id === id);

    if (!task) return;

    editingTaskId = id;

    document.getElementById("title").value = task.title;

    document.getElementById("description").value =
        task.description || "";

    document.getElementById("priority").value =
        task.priority;

    document.getElementById("status").value =
        task.status;

    document.getElementById("dueDate").value =
        task.dueDate
            ? new Date(task.dueDate).toISOString().split("T")[0]
            : "";

    document.getElementById("modalTitle").textContent =
        "Edit Task";

    document.querySelector(".submit-btn").textContent =
        "Update Task";

    document.getElementById("taskModal").style.display =
        "flex";
}

// Delete Task
async function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        alert("Task deleted successfully!");

        await loadTasks();

    } catch (error) {

        alert(error.message);

        console.error(error);
    }
}

// Quick Status Update
async function updateTaskStatus(id, newStatus) {

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                status: newStatus
            })

        });

        if (!response.ok) {
            throw new Error("Unable to update status");
        }

        await loadTasks();

    } catch (error) {

        alert(error.message);

        console.error(error);

        await loadTasks();
    }
}

// Handle Edit and Delete Buttons
document.getElementById("taskList").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;

        if (button.dataset.action === "edit") {
            editTask(id);
        }

        if (button.dataset.action === "delete") {
            deleteTask(id);
        }

    }
);

// Handle Quick Status Changes
document.getElementById("taskList").addEventListener(
    "change",
    function(event) {

        if (event.target.classList.contains("status-select")) {

            const id = event.target.dataset.id;

            const newStatus = event.target.value;

            updateTaskStatus(id, newStatus);
        }

    }
);

// Search Tasks
document.getElementById("searchInput").addEventListener(
    "input",
    displayTasks
);

// Filter by Status
document.getElementById("statusFilter").addEventListener(
    "change",
    displayTasks
);

// Filter by Priority
document.getElementById("priorityFilter").addEventListener(
    "change",
    displayTasks
);

// Close Modal when clicking outside
document.getElementById("taskModal").addEventListener(
    "click",
    function(event) {

        if (event.target === this) {
            closeTaskForm();
        }

    }
);

// Initial Load
loadTasks();
