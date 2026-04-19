import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="w-64 bg-white shadow-lg p-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">
        ScholarPath 🎓
      </h1>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="p-2 rounded hover:bg-blue-100">
          Dashboard
        </Link>
        <Link to="/universities" className="p-2 rounded hover:bg-blue-100">
          Universities
        </Link>
        <Link to="/scholarships" className="p-2 rounded hover:bg-blue-100">
          Scholarships
        </Link>
        <Link to="/compare" className="p-2 rounded hover:bg-blue-100">
          Compare
        </Link>
        <Link to="/profile" className="p-2 rounded hover:bg-blue-100">
          Profile
        </Link>
      </nav>
    </div>
  );
}