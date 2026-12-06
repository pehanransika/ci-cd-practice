
const express = require("express");

const app = express();
app.use(express.json());

let tasks = [
    { id: 1, title: "Learn CI/CD", completed: false },
    { id: 2, title: "Build an API", completed: true }
];

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Add a new task
app.post("/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            error: "Task title is required"
        });
    }

    const newTask = {
        id: tasks.length + 1,
        title: title.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const exists = tasks.some(task => task.id === id);

    if (!exists) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    tasks = tasks.filter(task => task.id !== id);

    res.json({ message: "Task deleted" });
});

module.exports = app;
