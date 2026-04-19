import { useState } from "react";
import { universities } from "../data/universities";

export default function Universities() {
  const [saved, setSaved] = useState([]);

  const saveUni = (uni) => {
    setSaved([...saved, uni]);
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">Universities 🎓</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {universities.map((u) => (
          <div className="bg-white p-4 shadow rounded">
            <h2>{u.name}</h2>
            <p>{u.country}</p>

            <button
              onClick={() => saveUni(u)}
              className="bg-blue-500 text-white px-3 py-1 mt-2 rounded"
            >
              Save
            </button>
          </div>
        ))}
      </div>

      {/* Saved List */}
      <h2 className="mt-6 text-xl">My College List</h2>
      {saved.map((u, i) => (
        <p key={i}>{u.name}</p>
      ))}
    </div>
  );
}