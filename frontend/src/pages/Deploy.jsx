import { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function Deploy() {
  const [projectId, setProjectId] = useState("");
  const [version, setVersion] = useState("");

  const deploy = async () => {
    try {
      await axios.post(`${API}/deploy`, {
        project_id: Number(projectId),
        version: version,
      });

      alert("✅ Deployment Successful");

      setProjectId("");
      setVersion("");

    } catch (error) {
      alert("❌ Deployment Failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg">

      <h1 className="text-3xl font-bold mb-8 text-center">
        🚀 Deploy Project
      </h1>

      <input
        className="border w-full p-3 rounded mb-4"
        type="number"
        placeholder="Project ID"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
      />

      <input
        className="border w-full p-3 rounded mb-6"
        type="text"
        placeholder="Version"
        value={version}
        onChange={(e) => setVersion(e.target.value)}
      />

      <button
        onClick={deploy}
        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded w-full"
      >
        🚀 Deploy
      </button>

    </div>
  );
}

export default Deploy;