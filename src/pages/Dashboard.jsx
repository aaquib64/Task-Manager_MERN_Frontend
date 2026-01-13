import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [projectsCount, setProjectsCount] = useState(0);
  const [tasksCount, setTasksCount] = useState(0);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/stats")
      .then((res) => {
        setProjectsCount(res.data.projectsCount);
        setTasksCount(res.data.tasksCount);
      })
      .catch(() => console.log("Stats fetch failed"));

    API.get("/users/projects")
      .then((res) => setProjects(res.data))
      .catch(() => console.log("Projects fetch failed"));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Overview of your projects and tasks
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Total Projects</p>
          <p className="text-4xl font-bold text-indigo-600">
            {projectsCount}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
          <p className="text-4xl font-bold text-emerald-600">
            {tasksCount}
          </p>
        </div>
      </div>

      {/* Projects Section */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            Your Projects
          </h2>
          <Link
            to="/projects"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p._id}
              className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:shadow transition"
            >
              <Link
                to={`/projects/${p._id}`}
                className="font-medium text-gray-800 hover:text-indigo-600"
              >
                {p.title}
              </Link>

              <Link
                to={`/projects/${p._id}`}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition"
              >
                Manage
              </Link>
            </div>
          ))}

          {projects.length === 0 && (
            <p className="text-gray-500 text-center py-6">
              No projects yet. Start by creating one 🚀
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
