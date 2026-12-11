// Imports here:
import { useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./services/taskService.js";

export default function App() {
  // ### STATES
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  // ### Load tasks from backend
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  //### Handler Functions :
  const handleAdd = async (task) => {
    setError("");
    try {
      const newTask = await createTask(task);
      setTasks((prevTasks) => [...prevTasks, newTask]);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id, task) => {
    setError("");
    try {
      const updatedTask = await updateTask(id, task);
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === id ? updatedTask : t)),
      );
      setEditingTask(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    setError("");
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (id) => {
    setError("");
    try {
      const updatedTask = await toggleTask(id);
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === id ? updatedTask : t)),
      );
    } catch (err) {
      setError(err.message);
    }
  };
  // Form Functions
  const getFormTask = (form) => {
    const formData = new FormData(form);
    return {
      title: formData.get("title"),
      description: formData.get("description"),
      priority: formData.get("priority"),
    };
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    await handleAdd(getFormTask(form));
    form.reset();
  };

  // #### FUTURE DIALOG
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await handleUpdate(editingTask.id, getFormTask(e.target));
  };

  // ### Open close
  const handleEdit = (task) => setEditingTask(task);
  const handleCancelEdit = () => setEditingTask(null);

  //## Filter :
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true; // "all"
  });

  return (
    <div>
      {/* ### MAIN APP NAME ###*/}
      <h1>Task Manager</h1>

      {/* #### TaskForm (add) #### */}
      <form onSubmit={handleAddSubmit}>
        <input type="text" name="title" placeholder="Title" />
        <textarea name="description" placeholder="Description" />
        <select name="priority" defaultValue="medium">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      {/* #### Error message ##### */}
      {error && <p>{error}</p>}

      {/* ### TaskFilter : All / Completed / Pending buttons, active one highlighted ### */}
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <span> Showing: {filter}</span>
      </div>

      {/* ### Loading text: show "Loading..." while loading is true #####*/}
      {loading && <p>Loading...</p>}

      {/* #### TaskList here: endless carousel with filteredTasks #####*/}
      {!loading && filteredTasks.length === 0 && <p>No tasks</p>}
      {/* #### FUTURE CAROUSEL */}
      <div>
        {filteredTasks.map((task) => (
          <div key={task.id}>
            <h3>
              {task.title} ({task.priority})
            </h3>
            <p>{task.description}</p>
            <small>
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </small>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task.id)}
              />
              Completed
            </label>
            <button onClick={() => handleEdit(task)}>Edit</button>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* #### I will decide edit modal ###*/}
      {editingTask && (
        <form key={editingTask.id} onSubmit={handleEditSubmit}>
          <h3>Edit task</h3>
          <input type="text" name="title" defaultValue={editingTask.title} />
          <textarea name="description" defaultValue={editingTask.description} />
          <select name="priority" defaultValue={editingTask.priority}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button type="submit">Save</button>
          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}
