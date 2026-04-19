import { useState } from "react";
import { universities } from "../data/universities";

export default function Compare() {
  const [selected, setSelected] = useState([]);

  const toggle = (u) => {
    if (selected.includes(u)) {
      setSelected(selected.filter((x) => x !== u));
    } else if (selected.length < 4) {
      setSelected([...selected, u]);
    }
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">Compare</h1>

      {universities.map((u) => (
        <button
          onClick={() => toggle(u)}
          className="block mb-2 bg-gray-200 p-2"
        >
          {u.name}
        </button>
      ))}

      <table className="mt-4 bg-white">
        <thead>
          <tr>
            <th>Name</th>
            <th>Country</th>
            <th>Fees</th>
          </tr>
        </thead>

        <tbody>
          {selected.map((u) => (
            <tr>
              <td>{u.name}</td>
              <td>{u.country}</td>
              <td>${u.fees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}