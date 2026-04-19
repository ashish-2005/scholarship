import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center p-10">
      <h1 className="text-5xl font-bold">ScholarPath 🚀</h1>
      <p className="mt-6">
        Discover Universities, Scholarships & AI Guidance
      </p>

      <Link
        to="/dashboard"
        className="mt-6 inline-block bg-white text-black px-6 py-2 rounded"
      >
        Get Started
      </Link>
    </div>
  );
}