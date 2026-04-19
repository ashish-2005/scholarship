export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl">
          Saved: 5
        </div>
        <div className="bg-green-500 text-white p-6 rounded-xl">
          Applications: 2
        </div>
        <div className="bg-purple-500 text-white p-6 rounded-xl">
          Deadlines: 3
        </div>
      </div>
    </div>
  );
}