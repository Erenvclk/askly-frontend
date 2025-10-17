import { connectDB } from "@/lib/mongodb";
import Message from "@/lib/models/Message";
import User from "@/lib/models/User";

export default async function handler(req, res) {
  if (req.method !== "GET")
    return res.status(405).json({ error: "Method not allowed" });

  try {
    await connectDB();
    const { email } = req.query; // giriş yapan kullanıcının e-postası

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı" });

    const messages = await Message.find({ receiver: user._id }).sort({ createdAt: -1 });
    return res.status(200).json(messages);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Sunucu hatası" });
  }
}
