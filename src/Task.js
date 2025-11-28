import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";
import "./Task.css";

export default function Task({ task, toggleDone, removeTask, editTask }) {
  return (
    <div className={`task ${task.done ? "done" : ""}`}>
      <div className="left" onClick={() => toggleDone(task.id)}>
        <div className="tick">{task.done && <FaCheck />}</div>
        <div className="text">{task.text}</div>
      </div>
      <div className="actions">
        <button onClick={() => editTask(task.id)}>
          <FaEdit />
        </button>
        <button onClick={() => removeTask(task.id)}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
