import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [search, setSearch] = useState("");

  const loadData = () => {
    axios.get(`${API}/projects`)
      .then((res) => setProjects(res.data));

    axios.get(`${API}/dashboard`)
      .then((res) => setDashboard(res.data));
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        🚀 DeployHub Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-5 mb-8">

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl">Projects</h2>
          <p className="text-3xl font-bold text-blue-700">
            {dashboard.total_projects}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl">Deployments</h2>
          <p className="text-3xl font-bold text-green-600">
            {dashboard.successful_deployments}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl">Failed</h2>
          <p className="text-3xl font-bold text-red-600">
            {dashboard.failed_deployments}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl">Active</h2>
          <p className="text-3xl font-bold text-purple-600">
            {dashboard.active_deployments}
          </p>
        </div>

      </div>

      <input
        className="border rounded p-3 w-full mb-6"
        placeholder="Search Project..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table-auto w-full bg-white shadow rounded">

        <thead className="bg-blue-700 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th>Name</th>
            <th>Version</th>
            <th>Environment</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {filteredProjects.map((project) => (

            <tr key={project.id} className="border-b text-center">

              <td className="p-3">{project.id}</td>
              <td>{project.name}</td>
              <td>{project.version}</td>
              <td>{project.environment}</td>

              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  {project.status}
                </span>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;