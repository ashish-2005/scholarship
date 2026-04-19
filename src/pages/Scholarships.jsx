import { useState } from "react";
import { scholarships } from "../data/scholarships";

export default function Scholarships() {
  const [result, setResult] = useState([]);

  const matchMe = () => {
    setResult(scholarships.slice(0, 2));
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">Scholarships</h1>

      <button
        onClick={matchMe}
        className="bg-purple-500 text-white px-4 py-2"
      >
        🤖 Match Me
      </button>

      {result.map((s) => (
        <div className="mt-3 bg-white p-4">
          <h2>{s.name}</h2>
        </div>
      ))}
    </div>
  );
}