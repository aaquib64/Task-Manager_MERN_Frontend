import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async () => {
    await API.post("/projects", { title, description });
    setTitle("");
    setDescription("");
    fetchProjects();
  };

  const deleteProject = async (id) => {
    await API.delete(`/projects/${id}`);
    fetchProjects();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800">Projects</h2>
        <p className="text-gray-500 mt-1">
          Manage and organize your work
        </p>
      </div>

      {/* Create Project Card */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-10">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Create New Project
        </h3>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={createProject}
            className="bg-indigo-600 hover:bg-indigo-700
              text-white px-6 py-2.5 rounded-lg font-medium transition shadow"
          >
            Add Project
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
              flex flex-col md:flex-row md:items-center md:justify-between
              hover:shadow-md transition"
          >
            <div>
              <Link
                to={`/projects/${p._id}/tasks`}
                className="text-xl font-semibold text-gray-800 hover:text-indigo-600"
              >
                {p.title}
              </Link>

              <div className="mt-1 text-sm text-gray-500 space-y-0.5">
                <p>Owner: {p.owner?.name}</p>
                <p>
                  Created:{" "}
                  {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <button
              onClick={() => deleteProject(p._id)}
              className="mt-4 md:mt-0 text-sm font-medium
                text-red-600 hover:text-red-700 transition"
            >
              Delete
            </button>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No projects found. Create your first project 🚀
          </div>
        )}
      </div>
    </div>
  );
}
