// Imports here:
import { useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./services/taskService.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import TaskList from "./components/TaskList.jsx";
import Dialog from "./components/ui/Dialog.jsx";
import Button from "./components/ui/Button.jsx";
import ThemeToggle from "./components/ui/ThemeToggle.jsx";
import "./styles/App.css";

export default function App() {
  // ### STATES
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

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

  // Runs after user confirms in the delete dialog
  const handleDelete = async () => {
    const id = deleteId;
    setDeleteId(null); // close dialog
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
    <div className="app container">
      {/* ### MAIN APP NAME ###*/}
      <header className="flex justify-between items-center">
        <h1>Task Manager</h1>
        <ThemeToggle />
      </header>

      {/* #### TaskForm (add) #### */}
      <TaskForm onSubmit={handleAdd} />

      {/* #### Error message ##### */}
      {error && <p>{error}</p>}

      {/* ### TaskFilter ### */}
      <TaskFilter filter={filter} onChange={setFilter} />

      {/* ### Loading text ### */}
      {loading && <p>Loading...</p>}

      {/* ### TaskList: endless carousel ### */}
      {!loading && (
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={setDeleteId}
        />
      )}

      {/* ### Edit task ### */}
      {editingTask && (
        <Dialog title="Edit task" onClose={handleCancelEdit}>
          <TaskForm
            key={editingTask.id}
            task={editingTask}
            onSubmit={(data) => handleUpdate(editingTask.id, data)}
            onCancel={handleCancelEdit}
          />
        </Dialog>
      )}

      {/* ### Delete confirm ### */}
      {deleteId && (
        <Dialog title="Delete task?" onClose={() => setDeleteId(null)}>
          <p>This task will be deleted.</p>
          <div className="dialog-buttons">
            <Button variant="secondary" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
