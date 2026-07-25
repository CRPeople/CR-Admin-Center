"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const router = useRouter();

  const preencherExemplo = () => {
    setUsuario("admin.crpeople");
    setSenha("123456");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, senha }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("A rota da API de autenticação não foi encontrada ou retornou HTML (404/500).");
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Erro ao processar autenticação.");
      }

      if (data.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setErro(err.message);
    }
  };

  return (
    <main className="min-h-screen bg-[#09090b] flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        {/* Card Principal */}
        <div className="bg-[#0e0e12] border border-[#22222d] rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">CR People Platform</h1>
            <p className="text-slate-400 text-sm">Entre com suas credenciais para continuar</p>
          </div>

          {erro && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl mb-6">
              {erro}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Usuário</label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
                className="w-full bg-[#181824] border border-[#2a2a38] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
                placeholder="ex: admin.crpeople"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Senha</label>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                className="w-full bg-[#181824] border border-[#2a2a38] rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/25 mt-2"
            >
              Entrar
            </button>
          </form>
        </div>

        {/* Atalho de Exemplo */}
        <div className="bg-[#0e0e12]/60 border border-[#22222d] rounded-xl p-4 text-center">
          <p className="text-xs text-slate-400 mb-2">Quer testar rapidamente?</p>
          <button
            type="button"
            onClick={preencherExemplo}
            className="text-xs bg-[#181824] hover:bg-[#22222d] text-indigo-400 font-medium px-3 py-2 rounded-lg border border-[#2a2a38] transition w-full"
          >
            Preencher com usuário <span className="text-white font-semibold">admin.crpeople</span>
          </button>
        </div>
      </div>
    </main>
  );
}