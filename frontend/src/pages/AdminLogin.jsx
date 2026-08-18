import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import { api } from "../api/client";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { token, role } = await api.login(username, password);
      localStorage.setItem("medicore_token", token);
      localStorage.setItem("medicore_role", role);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-5 py-20">
      <div className="text-center mb-6">
        <LockKeyhole className="mx-auto text-navy" size={32} />
        <h1 className="font-display text-2xl text-ink mt-3">Staff sign in</h1>
        <p className="text-slate text-sm mt-1">Super Admin, Department Admin, and Reception roles.</p>
      </div>

      <form onSubmit={onSubmit} className="bg-white border border-black/5 rounded-card p-6 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">Username</span>
          <input value={username} onChange={(e) => setUsername(e.target.value)} className="input" required />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" required />
        </label>
        {error && <p className="text-coral text-sm">{error}</p>}
        <button type="submit" className="bg-navy text-white font-semibold rounded-md py-3 text-sm hover:bg-navy-light transition-colors">
          Sign in
        </button>
        <p className="text-xs text-slate text-center">Demo credentials: admin / admin123</p>
      </form>
    </div>
  );
}
