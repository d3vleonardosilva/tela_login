"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("https://playtopiax.com:6100/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Username: email,
          Password: password,
        }),
      });

      if (res.ok) {
        router.push("/home");
      } else {
        setError("Credenciais inválidas");
      }
    } catch (err) {
      setError("Erro ao conectar com o servidor");
    }
  };

  return (
    <div className="flex h-screen">
      {/* Lado Esquerdo - Imagem */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-700 via-pink-600 to-indigo-900 items-center justify-center text-white">
        <h1 className="text-4xl font-bold">¡Hola de nuevo!</h1>
        <title />
      </div>

      {/* Lado Direito - Formulário */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-purple-700">
            Identifícate en Playtopia
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white p-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Ingresar
          </button>

          {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}
