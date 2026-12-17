import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function usuarioLogado() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return session.user;
}

export function filtroDoPerfil(usuario: { id: string; role?: string | null }) {
  if (usuario.role === "ADMIN") return {};
  if (usuario.role === "TECNICO") return { tecnicoId: usuario.id };
  return { solicitanteId: usuario.id };
}