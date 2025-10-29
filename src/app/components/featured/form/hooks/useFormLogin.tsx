import React from 'react'
import { useRouter } from "next/navigation";
import { fetchJson } from "../../../../lib/api";
import { useLocalStorage } from "../../../../hooks/useLocalStorage";

export const useFormLogin = () => {
  const router = useRouter();
  const [error, setErrorState] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // Remember-me persistence (localStorage) - only for test environments
  const [rememberMe, setRememberMe] = useLocalStorage<boolean>("rememberMe", false);

  // Load saved credentials when rememberMe is true
  React.useEffect(() => {
    if (rememberMe) {
      const savedEmail = localStorage.getItem("rememberMeEmail") || "";
      const savedPassword = localStorage.getItem("rememberMePassword") || "";
      if (!email && !password) {
        setEmail(savedEmail);
        setPassword(savedPassword);
      }
    }
  }, [rememberMe]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorState("");
    setLoading(true);
    try {
      const res = await fetchJson("https://playtopiax.com:6100/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ Username: email, Password: password }),
      });

      // For test: if rememberMe active, persist credentials
      if (rememberMe) {
        localStorage.setItem("rememberMeEmail", email);
        localStorage.setItem("rememberMePassword", password);
      }

      // If the API returned OK data (fetchJson would throw on non-ok)
      router.push("/home");
    } catch (err: any) {
      const msg = err?.message || "Erro ao conectar com o servidor";
      setErrorState(msg);
    } finally {
      setLoading(false);
    }
  };
 
  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    setErrorState,
    handleLogin,
    loading,
    rememberMe,
    setRememberMe
  }
}