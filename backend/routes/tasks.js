import { Router } from "express";
import validateTask from "../middleware/validateTask.js";
import validateId from "../middleware/validateId.js";

const router = Router();

//###### Memory storage
let tasks = [
  {
    id: 1,
    title: "Finish home assignment",
    description: "Backend first, then react part",
    completed: false,
    createdAt: new Date(),
    priority: "high",
  },
  {
    id: 2,
    title: "Learn useEffect",
    description: "Watch some videos about it",
    completed: true,
    createdAt: new Date(),
    priority: "medium",
  },
  {
    id: 3,
    title: "Go to gym",
    description: "",
    completed: false,
    createdAt: new Date(),
    priority: "low",
  },
];
let nextId = 4;

const findTask = (id) => tasks.find((task) => task.id === Number(id));

//#### GET /api/tasks
router.get("/", (req, res) => {
  res.status(200).json(tasks);
});

//#### POST /api/tasks
router.post("/", validateTask, (req, res) => {
  const { title, description = "", priority } = req.body;

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date(),
    priority,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

//### PUT /api/tasks/:id
router.put("/:id", validateId, validateTask, (req, res) => {
  const { id } = req.params;
  const task = findTask(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, description = "", priority } = req.body;
  task.title = title.trim();
  task.description = description.trim();
  task.priority = priority;

  res.status(200).json(task);
});

//#### DELETE /api/tasks/:id
router.delete("/:id", validateId, (req, res) => {
  const { id } = req.params;
  const task = findTask(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks = tasks.filter((t) => t.id !== task.id);
  res.status(204).send();
});

//#### PATCH /api/tasks/:id/toggle
router.patch("/:id/toggle", validateId, (req, res) => {
  const { id } = req.params;
  const task = findTask(id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.completed = !task.completed;
  res.status(200).json(task);
});

export default router;
