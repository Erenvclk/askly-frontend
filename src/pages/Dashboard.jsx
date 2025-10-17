import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import MessageCard from "../components/MessageCard";
import { mockMessages } from "../utils/mockData";
import CopyLinkBox from "../components/CopyLinkBox";

export default function Dashboard() {
  const total = mockMessages.length;
  const replied = mockMessages.filter((msg) => msg.isReplied).length;
  const pending = total - replied;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold mb-4">Mesaj Panosu 💬</h2>

        {/* İstatistikler */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatsCard title="Toplam Mesaj" value={total} />
          <StatsCard title="Cevaplanan" value={replied} />
          <StatsCard title="Bekleyen" value={pending} />
          {/* Profil Linki Kutusu */}
            <CopyLinkBox username="vahit_eren" />

        </div>

        {/* Mesajlar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {mockMessages.map((msg) => (
            <MessageCard key={msg.id} {...msg} />
          ))}
        </div>
      </main>
    </div>
  );
}
