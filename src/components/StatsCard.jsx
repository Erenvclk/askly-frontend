export default function StatsCard({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
      <p className="text-gray-500 text-sm mb-2">{title}</p>
      <h3 className="text-2xl font-semibold text-gray-800">{value}</h3>
    </div>
  );
}
