const STORAGE_KEY = "tasks_v1";
let tasks = [];

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

function loadTasks() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) tasks = JSON.parse(stored);
    addTask();
};

window.addEventListener('load', loadTasks);

function addTask() {
    document.getElementsByClassName("tasks")[0].innerHTML = "";
    tasks.forEach((task, index) => {
        document.getElementsByClassName("tasks")[0].innerHTML +=
            `<div class="task ${task.isDone ? "done" : ""}">
                <div class="taskHead">
                <div class="info">
                <p>${task.taskName}</p>
                <div class="date">
                                <p>${task.date}</p>
                                <i class="fas fa-table"></i>
                        </div>
                    </div>
                        <div class="icons">
                                <i onclick='deleteTask(${index})' id="icon1" class="fas fa-trash-can"></i>
                                ${task.isDone
                ? `
                                <i onclick= 'is_Done(${index})' id="icon4" class="fas fa-x"></i>
                                `
                : `
                                <i onclick= 'is_Done(${index})' id="icon2" class="fas fa-check"></i>
                                `
            }
                                <i onclick="updateTask(${index})" id="icon3" class="fas fa-pen"></i>
                                </div>
                                </div>
                        </div>`;
    });
}

function deleteTask(index) {
    let conf = confirm(
        "Are You Sure, Want Delete : " + tasks[index].taskName + " ?!",
    );
    if (conf == true) {
        tasks.splice(index, 1);
        saveTasks();
        addTask();
    }
}

function updateTask(index) {
    let upd = prompt("Update Task Name : " + tasks[index].taskName);
    if (!upd) return;
    let v = tasks[index].taskName.replace(tasks[index].taskName, upd);
    let now = new Date();
    let hours =
        now.getHours() > 12 && now.getHours() <= 24
            ? now.getHours() - 12
            : now.getHours();
    let min = now.getMinutes().toString().padStart(2, "0");
    let date =
        now.getDate() +
        "/" +
        (now.getMonth() + 1) +
        "/" +
        now.getFullYear() +
        " | " +
        hours +
        ":" +
        min;
    tasks[index].date = date;
    tasks[index].taskName = v;
    saveTasks();
    addTask();
}

function is_Done(index) {
    tasks[index].isDone = !tasks[index].isDone;
    saveTasks();
    addTask();
}

document.getElementById("add").addEventListener("click", () => {
    let taskName = prompt("Add Task Name : ");

    if (!taskName) return;

    let now = new Date();
    let hours =
        now.getHours() > 12 && now.getHours() <= 24
            ? now.getHours() - 12
            : now.getHours();
    let min = now.getMinutes().toString().padStart(2, "0");
    let date =
        now.getDate() +
        "/" +
        (now.getMonth() + 1) +
        "/" +
        now.getFullYear() +
        " | " +
        hours +
        ":" +
        min;

    let taskObj = {
        taskName: taskName,
        date: date,
        isDone: false,
    };

    tasks.push(taskObj);

    saveTasks();
    addTask();
});
