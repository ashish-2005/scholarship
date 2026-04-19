export default function Card({ title, subtitle, info }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition border">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-500">{subtitle}</p>
      <p className="mt-2">{info}</p>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg">
        View Details →
      </button>
    </div>
  );
}