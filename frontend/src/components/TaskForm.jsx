import "../styles/TaskForm.css";
import Button from "./ui/Button.jsx";

const TaskForm = ({ task, onSubmit, onCancel }) => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    await onSubmit({
      title: formData.get("title"),
      description: formData.get("description"),
      priority: formData.get("priority"),
    });
    form.reset();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        defaultValue={task ? task.title : ""}
      />
      <textarea
        name="description"
        placeholder="Description"
        defaultValue={task ? task.description : ""}
      />
      <select name="priority" defaultValue={task ? task.priority : "medium"}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <Button type="submit">{task ? "Save" : "Add Task"}</Button>
      {onCancel && (
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      )}
    </form>
  );
};

export default TaskForm;
