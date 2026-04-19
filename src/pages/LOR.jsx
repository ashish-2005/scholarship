import { useState } from "react";

export default function LOR() {
  const [type, setType] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput(`
      I am pleased to recommend this student as a ${type}.
      They have demonstrated strong skills and dedication.
    `);
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">LOR Generator</h1>

      <select onChange={(e) => setType(e.target.value)}>
        <option>Professor</option>
        <option>Manager</option>
      </select>

      <button onClick={generate} className="bg-purple-500 text-white px-3 py-1 ml-2">
        Generate LOR
      </button>

      <p className="mt-4">{output}</p>
    </div>
  );
}