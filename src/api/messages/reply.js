import { connectDB } from "@/lib/mongodb";
import Message from "@/lib/models/Message";

export default async function handler(req, res) {
  if (req.method !== "PATCH")
    return res.status(405).json({ error: "Method not allowed" });

  try {
    await connectDB();
    const { id, reply } = req.body;

    const message = await Message.findById(id);
    if (!message) return res.status(404).json({ error: "Mesaj bulunamadı" });

    message.reply = reply;
    message.isReplied = true;
    await message.save();

    return res.status(200).json({ message: "Cevap kaydedildi ✅" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Sunucu hatası" });
  }
}
