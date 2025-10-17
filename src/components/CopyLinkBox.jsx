import { useState } from "react";

export default function CopyLinkBox({ username }) {
  const [copied, setCopied] = useState(false);
  const link = `https://askly.vercel.app/u/${username}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
      <p className="text-gray-700 mb-2">Profil linkin:</p>
      <div className="flex items-center gap-2">
        <input
          readOnly
          value={link}
          className="border border-gray-300 rounded-lg px-3 py-1 w-64 text-sm text-gray-600"
        />
        <button
          onClick={handleCopy}
          className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition"
        >
          {copied ? "Kopyalandı ✅" : "Kopyala"}
        </button>
      </div>
    </div>
  );
}
