import "./App.css";
import Card from "./Card";
import Btn from "./btn";
import { useState } from "react";

const TASKs = [];

function App() {
  const [tasks, setTasks] = useState(TASKs);
  const [addValue, setAddValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {
    if (addValue.trim() !== "") {
      if (isEditing) {
        setTasks(
          tasks.map((task, index) =>
            index === editIndex ? { ...task, description: addValue } : task
          )
        );
        setIsEditing(false);
        setEditIndex(null);
      } else {
        setTasks([...tasks, { description: addValue, id: Date.now() }]);
      }
      setAddValue("");
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((_, index) => index !== id));

    if (isEditing && editIndex === id) {
      setIsEditing(false);
      setEditIndex(null);
      setAddValue("");
    }
  };

  const startEdit = (index) => {
    setIsEditing(true);
    setEditIndex(index);
    setAddValue(tasks[index].description);
  };

  const clearAllTasks = () => {
    setTasks([]);
    setIsEditing(false);
    setEditIndex(null);
    setAddValue("");
  };

  return (
    <div className="container mx-auto p-4  bg-amber-400 min-h-screen w-200">
      <h1 className="text-2xl font-bold text-amber-950 mb-4">Add Task</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={addValue}
          onChange={(e) => setAddValue(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        />
        <button
          className="bg-amber-400 hover:bg-amber-500 text-white px-4 py-2 rounded"
          onClick={handleSubmit}
        >
          {isEditing ? "Save" : "Add"}
        </button>
      </div>

      {tasks.length > 0 && (
        <div className="mb-4">
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            onClick={clearAllTasks}
          >
            Clear All
          </button>
        </div>
      )}

      <div className="space-y-2  text-amber-900 border-l-amber-950">
        {tasks.map((task, index) => (
          <Card
            key={index}
            description={task.description}
            onEdit={() => startEdit(index)}
            onDelete={() => deleteTask(index)}
            label1="DELETE"
            label2="EDIT"
            Btn={
              <Btn
                label1="DELETE"
                label2="EDIT"
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              />
            }
          />
        ))}
      </div>
    </div>
  );
}

export default App;
