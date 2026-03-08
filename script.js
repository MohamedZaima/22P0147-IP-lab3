class Task {
    constructor(description) {
        this.description = description;
        this.completed = false;
    }
}

const tasks = [];
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
    const description = taskInput.value.trim();
    if (description === "") return;

    const newTask = new Task(description);
    tasks.push(newTask);
    renderTasks();
    taskInput.value = "";
});

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.classList.add("task");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.description}</span>
            <button class="delete-btn">X</button>
        `;

        li.querySelector("span").addEventListener("click", () => {
            task.completed = !task.completed;
            renderTasks();
        });

        li.querySelector(".delete-btn").addEventListener("click", (e) => {
            e.stopPropagation(); 
            tasks.splice(index, 1);
            renderTasks();
        });

        taskList.appendChild(li);
    });
}