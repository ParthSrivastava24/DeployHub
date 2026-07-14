import { Link } from "react-router-dom";
import { FaHome, FaRocket, FaHistory } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-3xl font-bold">
          🚀 DeployHub
        </h1>

        <div className="flex gap-8 text-lg">

          <Link
            to="/"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/deploy"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
          >
            <FaRocket />
            Deploy
          </Link>

          <Link
            to="/history"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
          >
            <FaHistory />
            History
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;