import "../styles/TaskFilter.css";
import Button from "./ui/Button.jsx";

const TaskFilter = ({ filter, onChange }) => {
  return (
    <div className="task-filter">
      <Button
        variant={filter === "all" ? "primary" : "secondary"}
        onClick={() => onChange("all")}
      >
        All
      </Button>
      <Button
        variant={filter === "completed" ? "primary" : "secondary"}
        onClick={() => onChange("completed")}
      >
        Completed
      </Button>
      <Button
        variant={filter === "pending" ? "primary" : "secondary"}
        onClick={() => onChange("pending")}
      >
        Pending
      </Button>
      <span> Showing: {filter}</span>
    </div>
  );
};

export default TaskFilter;
