import { useState } from "react";

export default function Profile() {
  const [gpa, setGpa] = useState("");
  const [ielts, setIelts] = useState("");
  const [result, setResult] = useState("");

  const evaluate = () => {
    if (gpa > 8.5 && ielts > 7)
      setResult("Ambitious: MIT, Stanford");
    else if (gpa > 7)
      setResult("Target: IIT, NUS");
    else
      setResult("Safe Universities");
  };

  return (
    <div>
      <h1 className="text-3xl mb-4">Profile</h1>

      <input
        placeholder="GPA"
        onChange={(e) => setGpa(e.target.value)}
        className="block mb-2"
      />

      <input
        placeholder="IELTS"
        onChange={(e) => setIelts(e.target.value)}
        className="block mb-2"
      />

      <button onClick={evaluate} className="bg-green-500 text-white px-3 py-1">
        Evaluate
      </button>

      <p className="mt-3">{result}</p>
    </div>
  );
}