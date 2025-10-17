import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    // Kullanıcıyı AuthContext'e aktar
    loginUser(data.user);

    alert("Giriş başarılı 🎉");
    navigate("/dashboard");
  } catch (err) {
    setError(err.message || "Giriş başarısız");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="mb-4 text-3xl font-bold">Giriş Yap</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-72">
        <input
          type="email"
          name="email"
          placeholder="E-posta"
          onChange={handleChange}
          required
          className="p-2 border rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Şifre"
          onChange={handleChange}
          required
          className="p-2 border rounded"
        />
        <button
          disabled={loading}
          className="p-2 text-white bg-blue-500 rounded hover:bg-blue-600"
        >
          {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
        </button>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </form>
      <p className="mt-4 text-sm text-gray-500">
        Hesabın yok mu?{" "}
        <Link to="/register" className="text-blue-500 hover:underline">
          Kayıt ol
        </Link>
      </p>
    </div>
  );
}
//burası kullanıcı giriş sayfası