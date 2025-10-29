import { redirect } from "next/navigation";

// Redireciona a raiz do site para a rota de login
export default function Page() {
  redirect("/login");
}
