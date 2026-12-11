import TaskItem from "./TaskItem.jsx";
import "../styles/TaskList.css";

const TaskList = ({ tasks, onToggle, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return <p>No tasks</p>;
  }

  if (tasks.length === 1) {
    return (
      <div className="task-list-single">
        <TaskItem
          task={tasks[0]}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    );
  }

  let cards = [...tasks];
  while (cards.length < 6) {
    cards = [...cards, ...tasks];
  }

  const allCards = [...cards, ...cards];

  //## ~4 seconds per card
  const duration = cards.length * 4;

  return (
    <div className="carousel">
      <div
        className="carousel-track"
        style={{ animationDuration: `${duration}s` }}
      >
        {allCards.map((task, index) => (
          <div className="carousel-slide" key={index}>
            <TaskItem
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
