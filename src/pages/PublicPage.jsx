import { useState } from "react";
import { useParams } from "react-router-dom";

export default function PublicPage() {
  const { username } = useParams();
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() === "") return;
    setSent(true);
    setMessage("");
    setTimeout(() => setSent(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md text-center">
        <h2 className="text-xl font-semibold mb-3">
          {username}’e anonim mesaj gönder 💬
        </h2>
        {sent && (
          <p className="text-green-600 mb-3">Mesaj başarıyla gönderildi 🎉</p>
        )}
        <form onSubmit={handleSubmit}>
          <textarea
            className="w-full p-3 border rounded-xl mb-4 text-sm"
            rows="4"
            placeholder="Mesajını yaz..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Gönder
          </button>
        </form>
      </div>
    </div>
  );
}
