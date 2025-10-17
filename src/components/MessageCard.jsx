export default function MessageCard({ content, date, isReplied }) {
  return (
    <div
      className={`p-4 rounded-xl border shadow-sm ${
        isReplied ? "bg-green-50 border-green-200" : "bg-white border-gray-200"
      }`}
    >
      <p className="text-gray-800 mb-3">{content}</p>
      <div className="flex justify-between text-sm text-gray-500">
        <span>{date}</span>
        <span>{isReplied ? "Cevaplandı ✅" : "Cevap bekliyor ⏳"}</span>
      </div>
    </div>
  );
}
