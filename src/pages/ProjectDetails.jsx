import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function ProjectDetails() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Todo");

  const fetchTasks = async () => {
    const res = await API.get(`/tasks/${id}`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await API.post("/tasks", {
      title,
      project: id,
      priority,
      status,
    });
    setTitle("");
    fetchTasks();
  };

  const updateStatus = async (taskId, newStatus) => {
    await API.put(`/tasks/${taskId}`, { status: newStatus });
    fetchTasks();
  };

  const deleteTask = async (taskId) => {
    await API.delete(`/tasks/${taskId}`);
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800">Tasks</h2>
        <p className="text-gray-500 mt-1">
          Manage tasks for this project
        </p>
      </div>

      {/* Add Task */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Create New Task
        </h3>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="px-4 py-2.5 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button
            onClick={createTask}
            className="bg-indigo-600 hover:bg-indigo-700
              text-white px-6 py-2.5 rounded-lg font-medium transition shadow"
          >
            Add Task
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
              flex flex-col md:flex-row md:items-center md:justify-between
              hover:shadow-md transition"
          >
            <div>
              <p className="text-lg font-semibold text-gray-800">
                {task.title}
              </p>

              <div className="mt-1 flex gap-2 text-sm">
                <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  {task.status}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    task.priority === "High"
                      ? "bg-red-500"
                      : task.priority === "Medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            </div>

            <div className="flex gap-4 mt-4 md:mt-0">
              <button
                onClick={() => updateStatus(task._id, "Done")}
                className="text-sm font-medium text-emerald-600 hover:underline"
              >
                Mark Done
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No tasks yet. Add your first task ✨
          </div>
        )}
      </div>
    </div>
  );
}
