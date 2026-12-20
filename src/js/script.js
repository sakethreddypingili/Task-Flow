/* ==========================================
   Kanban Board JavaScript
   Author : Mahendra Yadav

   Features:
   1. Add Task
   2. Edit Task
   3. Delete Task
   4. Drag & Drop
   5. localStorage
========================================== */


/* ==========================================
   DOM Elements Select Kar Rahe Hain
========================================== */

const addTaskButton = document.getElementById("addTaskButton");
const taskModal = document.getElementById("taskModal");
const closeModalButton = document.getElementById("closeModalButton");
const saveTaskButton = document.getElementById("saveTaskButton");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskPriority = document.getElementById("taskPriority");
const taskStatus = document.getElementById("taskStatus");

/* ==========================================
   Global Variables
========================================== */

// Edit mode ke liye
let editingTask = null;

// Drag and Drop ke liye
let draggedTask = null;


/* ==========================================
   Modal Open
========================================== */

addTaskButton.addEventListener("click", function () {

    editingTask = null;

    taskTitle.value = "";
    taskDescription.value = "";
    taskPriority.value = "Low";
    taskStatus.value = "todoTasks";

    taskModal.style.display = "flex";
});


/* ==========================================
   Modal Close
========================================== */

closeModalButton.addEventListener("click", function () {

    taskModal.style.display = "none";

});


/* ==========================================
   Save Button
========================================== */

saveTaskButton.addEventListener("click", function () {

    let title = taskTitle.value.trim();
    let description = taskDescription.value.trim();
    let priority = taskPriority.value;
    let status = taskStatus.value;

    if (title === "") {

        alert("Please Enter Task Title");

        return;
    }

    // Edit Mode
    if (editingTask !== null) {

        editingTask.querySelector(".taskTitle").textContent = title;

        editingTask.querySelector(".taskDescription").textContent = description;

        editingTask.querySelector(".taskPriority").textContent =
            "Priority: " + priority;

        document
            .getElementById(status)
            .appendChild(editingTask);

        saveTasks();

        taskModal.style.display = "none";

        return;
    }

    // New Task Create
    createTask(
        title,
        description,
        priority,
        status
    );

    saveTasks();

    taskModal.style.display = "none";

});


/* ==========================================
   Task Create Function
========================================== */

function createTask(
    title,
    description,
    priority,
    status
) {

    let taskCard =
        document.createElement("div");

    taskCard.classList.add("task-card");

    taskCard.setAttribute(
        "draggable",
        "true"
    );

    taskCard.innerHTML = `

        <h3 class="taskTitle">${title}</h3>

        <p class="taskDescription">
            ${description}
        </p>

        <p class="taskPriority">
            Priority: ${priority}
        </p>

        <button class="editButton">
            Edit
        </button>

        <button class="deleteButton">
            Delete
        </button>

    `;

    document
        .getElementById(status)
        .appendChild(taskCard);


    /* ==========================
       Delete Button
    ========================== */

    let deleteButton =
        taskCard.querySelector(".deleteButton");

    deleteButton.addEventListener(
        "click",
        function () {

            taskCard.remove();

            saveTasks();
        }
    );


    /* ==========================
       Edit Button
    ========================== */

    let editButton =
        taskCard.querySelector(".editButton");

    editButton.addEventListener(
        "click",
        function () {

            editingTask = taskCard;

            taskTitle.value = taskCard
                .querySelector(".taskTitle")
                .textContent;

            taskDescription.value = taskCard
                .querySelector(".taskDescription")
                .textContent;

            let priorityText = taskCard
                .querySelector(".taskPriority")
                .textContent;

            priorityText =
                priorityText.replace(
                    "Priority: ",
                    ""
                );

            taskPriority.value =
                priorityText;

            let parentColumn =
                taskCard.parentElement.id;

            taskStatus.value =
                parentColumn;

            taskModal.style.display =
                "flex";

        }
    );


    /* ==========================
       Drag Start
    ========================== */

    taskCard.addEventListener(
        "dragstart",
        function () {

            draggedTask = taskCard;

            taskCard.classList.add(
                "dragging"
            );

        }
    );


    /* ==========================
       Drag End
    ========================== */

    taskCard.addEventListener(
        "dragend",
        function () {

            taskCard.classList.remove(
                "dragging"
            );

            saveTasks();

        }
    );

}


/* ==========================================
   Drag And Drop Columns
========================================== */

let allColumns =
    document.querySelectorAll(
        ".task-area"
    );

allColumns.forEach(function (
    column
) {

    column.addEventListener(
        "dragover",
        function (event) {

            event.preventDefault();

        }
    );

    column.addEventListener(
        "drop",
        function () {

            if (draggedTask) {

                column.appendChild(
                    draggedTask
                );

                saveTasks();
            }

        }
    );

});


/* ==========================================
   Local Storage Save
========================================== */

function saveTasks() {

    let tasks = [];

    document
        .querySelectorAll(".task-card")
        .forEach(function (card) {

            tasks.push({

                title: card.querySelector(
                    ".taskTitle"
                ).textContent,

                description:
                    card.querySelector(
                        ".taskDescription"
                    ).textContent,

                priority:
                    card.querySelector(
                        ".taskPriority"
                    ).textContent.replace(
                        "Priority: ",
                        ""
                    ),

                status:
                    card.parentElement.id

            });

        });

    localStorage.setItem(
        "kanbanTasks",
        JSON.stringify(tasks)
    );

}


/* ==========================================
   Local Storage Load
========================================== */

function loadTasks() {

    let tasks =
        JSON.parse(
            localStorage.getItem(
                "kanbanTasks"
            )
        );

    if (tasks === null) {

        return;
    }

    tasks.forEach(function (
        task
    ) {

        createTask(
            task.title,
            task.description,
            task.priority,
            task.status
        );

    });

}


/* ==========================================
   Modal Ke Bahar Click
========================================== */

window.addEventListener(
    "click",
    function (event) {

        if (
            event.target === taskModal
        ) {

            taskModal.style.display =
                "none";

        }

    }
);


/* ==========================================
   Page Load Hote Hi Data Load
========================================== */

loadTasks();