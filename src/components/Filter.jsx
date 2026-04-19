export default function Filter({ setCountry }) {
  return (
    <select
      onChange={(e) => setCountry(e.target.value)}
      className="p-3 border rounded-lg"
    >
      <option value="">All</option>
      <option value="USA">USA</option>
      <option value="India">India</option>
    </select>
  );
}