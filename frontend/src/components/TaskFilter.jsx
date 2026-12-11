import "../styles/TaskFilter.css";

const TaskFilter = ({ filter, onChange }) => {
  return (
    <div>
      <button onClick={() => onChange("all")}>All</button>
      <button onClick={() => onChange("completed")}>Completed</button>
      <button onClick={() => onChange("pending")}>Pending</button>
      <span> Showing: {filter}</span>
    </div>
  );
};

export default TaskFilter;
