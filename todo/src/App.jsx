import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import './App.css';

function App() {
  const iconSize =16
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTaskList(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(taskList));
  }, [taskList]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    if (!task.title.trim()) return;
    const newTask = { ...task, id: uuidv4() };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    setTaskList((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  }

  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); add(formData); }}>
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />
        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />
        <button type="submit">
          <Plus color="green" size={iconSize} /> Ajouter
        </button>
      </form>

      <div>
        <h2>To do</h2>
        <ul>
          {taskList.filter(task => !task.isComplete).map((task) => (
            <li key={task.id}>
              <p>{task.title}</p>
              <p>{task.desc}</p>
              <button onClick={() => deleteTask(task.id)}>
                <Trash color="red" size={iconSize} />
                Delete
              </button>
              <button onClick={() => complete(task.id)}>
                <CheckCircle color="green" size={iconSize} />
                Complete
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Completed</h2>
        <ul>
          {taskList.filter(task => task.isComplete).map((task) => (
            <li key={task.id}>
              <p>{task.title}</p>
              <p>{task.desc}</p>
              <button onClick={() => deleteTask(task.id)}>
                <Trash color="red" size={iconSize} />
                Delete
              </button>
              <button onClick={() => complete(task.id)}>
                <CheckCircle color="green" size={iconSize} />
                Uncomplete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
