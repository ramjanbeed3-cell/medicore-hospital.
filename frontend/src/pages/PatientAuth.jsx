import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound } from "lucide-react";
import { api } from "../api/client";

export default function PatientAuth() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const result = mode === "login"
        ? await api.patientLogin(form.phone, form.password)
        : await api.patientRegister(form);
      localStorage.setItem("medicore_patient_token", result.token);
      localStorage.setItem("medicore_patient_name", result.name || form.name);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-5 py-20">
      <div className="text-center mb-6">
        <UserRound className="mx-auto text-navy" size={32} />
        <h1 className="font-display text-2xl text-ink mt-3">
          {mode === "login" ? "Patient sign in" : "Create your account"}
        </h1>
        <p className="text-slate text-sm mt-1">Book appointments and track visits faster.</p>
      </div>

      <form onSubmit={onSubmit} className="bg-white border border-black/5 rounded-card p-6 flex flex-col gap-4">
        {mode === "signup" && (
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">Full name</span>
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" required />
          </label>
        )}
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">Phone number</span>
          <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="input" required />
        </label>
        {mode === "signup" && (
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">Email (optional)</span>
            <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="input" />
          </label>
        )}
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">Password</span>
          <input type="password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} className="input" required />
        </label>

        {error && <p className="text-coral text-sm">{error}</p>}

        <button type="submit" className="bg-navy text-white font-semibold rounded-md py-3 text-sm hover:bg-navy-light transition-colors">
          {mode === "login" ? "Sign in" : "Create account"}
        </button>

        <button
          type="button"
          onClick={() => { setError(""); setMode(mode === "login" ? "signup" : "login"); }}
          className="text-xs text-slate text-center"
        >
          {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </form>
    </div>
  );
}