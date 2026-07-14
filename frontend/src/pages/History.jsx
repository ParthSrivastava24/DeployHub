import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    const loadHistory = () => {

      axios
        .get(`${API}/deployments`)
        .then((res) => setHistory(res.data));

    };

    loadHistory();

    const interval = setInterval(loadHistory, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        📜 Deployment History
      </h1>

      <table className="table-auto w-full bg-white shadow rounded">

        <thead className="bg-blue-700 text-white">

          <tr>
            <th className="p-4">Project ID</th>
            <th>Version</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {history.map((deployment) => (

            <tr
              key={deployment.id}
              className="border-b text-center"
            >
              <td className="p-3">{deployment.project_id}</td>
              <td>{deployment.version}</td>
              <td>{deployment.status}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default History;