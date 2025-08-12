document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");
    const filterButtons = document.querySelectorAll(".filters button");
    const clearCompletedBtn = document.getElementById("clearCompleted");

    // ✅ Add Task
    addTaskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText !== "") {
            const li = document.createElement("li");

            // Create checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.classList.add("task-checkbox");

            // Create span for text
            const taskSpan = document.createElement("span");
            taskSpan.textContent = taskText;

            // Create delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");

            // Append all
            li.appendChild(checkbox);
            li.appendChild(taskSpan);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
            taskInput.value = "";

            // ✅ Toggle complete on checkbox click
            checkbox.addEventListener("change", () => {
                li.classList.toggle("completed", checkbox.checked);
            });

            // ✅ Delete task
            deleteBtn.addEventListener("click", () => {
                li.remove();
            });
        }
    });

    // ✅ Filter Tasks
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            const filter = button.getAttribute("data-filter");

            document.querySelectorAll("#taskList li").forEach(task => {
                switch (filter) {
                    case "all":
                        task.style.display = "flex";
                        break;
                    case "active":
                        task.style.display = task.classList.contains("completed") ? "none" : "flex";
                        break;
                    case "completed":
                        task.style.display = task.classList.contains("completed") ? "flex" : "none";
                        break;
                }
            });
        });
    });

    // ✅ Clear Completed
    clearCompletedBtn.addEventListener("click", () => {
        document.querySelectorAll("#taskList li.completed").forEach(task => task.remove());
    });
});
