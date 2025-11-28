import { useState, useEffect } from "react";
import Task from "./Task";
import "./App.css";
import { AnimatePresence, motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([{ id: Date.now(), text, done: false }, ...tasks]);
    setText("");
  };

  const toggleDone = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (id) => {
    const newText = prompt("عدل المهمة:", tasks.find((t) => t.id === id).text);
    if (!newText) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  return (
    <div className="app">
      <h1>✨ مدير المهام</h1>

      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اكتبي مهمة جديدة..."
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>
          <FaPlus /> أضف
        </button>
      </div>

      <div className="filters">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "الكل" : f === "active" ? "نشطة" : "مكتملة"}
          </button>
        ))}
      </div>

      <div className="task-list">
        <AnimatePresence>
          {filteredTasks.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Task
                task={t}
                toggleDone={toggleDone}
                removeTask={removeTask}
                editTask={editTask}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="summary">
        <span>المهام: {tasks.length}</span>
        <span>غير مكتملة: {tasks.filter((t) => !t.done).length}</span>
      </div>
    </div>
  );
}

export default App;
