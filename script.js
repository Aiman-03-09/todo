
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
            completedCount++;
        }

        let buttons = document.createElement("div");

        buttons.className = "task-buttons";

        let completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "Undo" : "Complete";

        completeButton.className = "complete-btn";

        completeButton.onclick = function() {
            toggleTask(index);
        };

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteTask(index);
        };

        buttons.appendChild(completeButton);
        buttons.appendChild(deleteButton);

        li.appendChild(span);
        li.appendChild(buttons);

        taskList.appendChild(li);

    });

    document.getElementById("totalTasks").textContent =
        "Total: " + tasks.length;

    document.getElementById("completedTasks").textContent =
        "Completed: " + completedCount;

    document.getElementById("emptyMessage").style.display =
        tasks.length === 0 ? "block" : "none";
}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}
