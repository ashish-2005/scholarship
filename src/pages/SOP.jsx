import { useState } from "react";

export default function SOP() {
  const [goal, setGoal] = useState("");
  const [country, setCountry] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput(`
      I aspire to pursue higher education in ${country}.
      My goal is ${goal}.
      This will help me grow academically and professionally.
    `);
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">SOP Generator</h1>

      <input
        placeholder="Career Goal"
        onChange={(e) => setGoal(e.target.value)}
        className="block mb-2"
      />

      <input
        placeholder="Country"
        onChange={(e) => setCountry(e.target.value)}
        className="block mb-2"
      />

      <button onClick={generate} className="bg-blue-500 text-white px-3 py-1">
        Generate SOP
      </button>

      <p className="mt-4">{output}</p>
    </div>
  );
}