import "../styles/TaskItem.css";

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className="task-item">
      <h3>
        {task.title} ({task.priority})
      </h3>
      <p>{task.description}</p>
      <small>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        Completed
      </label>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
};

export default TaskItem;
