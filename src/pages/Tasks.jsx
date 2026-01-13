import { useState, useEffect } from "react";
import API from "../api/axios";
import { useParams } from "react-router-dom";

export default function Tasks() {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [editTaskId, setEditTaskId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Todo",
    priority: "Medium",
    dueDate: ""
  });

  const fetchTasks = async () => {
    const res = await API.get(`/tasks/${projectId}`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await API.post("/tasks", { ...form, project: projectId });
    resetForm();
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditTaskId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.split("T")[0] : ""
    });
  };

  const updateTask = async () => {
    await API.put(`/tasks/${editTaskId}`, form);
    resetForm();
    fetchTasks();
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const resetForm = () => {
    setEditTaskId(null);
    setForm({
      title: "",
      description: "",
      status: "Todo",
      priority: "Medium",
      dueDate: ""
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-800">Tasks</h2>
          <p className="text-gray-500 mt-1">
            Create, update, and track your tasks
          </p>
        </div>

        {/* ================= FORM ================= */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-10">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editTaskId ? "Edit Task" : "Create New Task"}
          </h3>

          <div className="space-y-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <textarea
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="Task description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                className="px-4 py-2.5 rounded-lg border border-gray-300
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option>Todo</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>

              <select
                className="px-4 py-2.5 rounded-lg border border-gray-300
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={form.dueDate}
              onChange={(e) =>
                setForm({ ...form, dueDate: e.target.value })
              }
            />

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={editTaskId ? updateTask : createTask}
                className="bg-indigo-600 hover:bg-indigo-700 text-white
                  px-6 py-2.5 rounded-lg font-medium transition shadow"
              >
                {editTaskId ? "Update Task" : "Add Task"}
              </button>

              {editTaskId && (
                <button
                  onClick={resetForm}
                  className="bg-gray-300 hover:bg-gray-400
                    text-gray-800 px-6 py-2.5 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ================= TASK LIST ================= */}
        <div className="space-y-4">
          {tasks.map((t) => (
            <div
              key={t._id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                flex flex-col sm:flex-row sm:items-start sm:justify-between
                hover:shadow-md transition"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {t.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {t.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-3 text-sm">
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                    {t.status}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-white ${
                      t.priority === "High"
                        ? "bg-red-500"
                        : t.priority === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                  >
                    {t.priority}
                  </span>

                  {t.dueDate && (
                    <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600">
                      Due:{" "}
                      {new Date(t.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-4 mt-4 sm:mt-0">
                <button
                  onClick={() => startEdit(t)}
                  className="text-sm font-medium text-indigo-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTask(t._id)}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {tasks.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No tasks yet. Create one to get started 🚀
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
