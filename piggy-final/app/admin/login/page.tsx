"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { adminLogin } from "@/lib/storage";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (adminLogin(password)) {
      router.push("/admin");
    } else {
      setError("Senha incorreta. Dica: piggy2026 (mock)");
    }
  };

  return (
    <div className="min-h-screen bg-piggy-navy flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl p-8 md:p-10 max-w-md w-full shadow-2xl animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-piggy-navy rounded-full flex items-center justify-center text-white text-xl mx-auto mb-3">
            🐷
          </div>
          <h1 className="headline text-2xl text-piggy-dark mb-1">Piggy Admin</h1>
          <p className="text-xs text-piggy-subtle">Acesso restrito ao painel</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-piggy-dark mb-1.5">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Digite a senha"
              className={`w-full bg-piggy-gray border rounded-xl px-4 py-3 text-sm focus:outline-none ${
                error ? "border-red-400" : "border-piggy-line focus:border-piggy-navy"
              }`}
              autoFocus
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          </div>
          <button
            onClick={handleLogin}
            className="w-full bg-piggy-navy text-white py-3 rounded-full text-sm font-medium hover:scale-[1.02] transition shadow-lg"
          >
            Entrar
          </button>
        </div>

        <Link
          href="/"
          className="block text-center text-xs text-piggy-subtle hover:text-piggy-dark mt-6"
        >
          ← Voltar ao site
        </Link>

        <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-[10px] text-yellow-800">
          ⚠️ <strong>Mock de autenticação.</strong> Para produção, integre com Supabase Auth ou
          similar. Senha atual: <code className="bg-yellow-100 px-1 rounded">piggy2026</code>
        </div>
      </div>
    </div>
  );
}
