const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: "Learn React", done: false },
  { id: 2, title: "Build my first API", done: false },
];
let nextId = 3;

// Home route
app.get("/", (req, res) => {
  res.send("Task Manager API is running!");
});

// READ: get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// CREATE: add a new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = { id: nextId++, title: title.trim(), done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// UPDATE: change a task
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.done !== undefined) task.done = req.body.done;

  res.json(task);
});

// DELETE: remove a task
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter((t) => t.id !== id);
  res.status(204).send();
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});