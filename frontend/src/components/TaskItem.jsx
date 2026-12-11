import "../styles/TaskItem.css";
import Button from "./ui/Button.jsx";

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div
      className={`task-item priority-${task.priority} ${task.completed ? "completed" : ""}`}
    >
      <h3>
        {task.title} ({task.priority})
      </h3>
      {task.description && <p>{task.description}</p>}
      <small>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        Completed
      </label>
      <div className="task-item-buttons flex gap-sm">
        <Button variant="secondary" onClick={() => onEdit(task)}>
          Edit
        </Button>
        <Button variant="secondary" onClick={() => onDelete(task.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
};

export default TaskItem;
