import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold">Merhaba, {user?.username}</h1>
      <button
        onClick={logout}
        className="mt-2 text-sm text-red-500 hover:underline"
      >
        Çıkış Yap
      </button>
    </div>
  );
}
