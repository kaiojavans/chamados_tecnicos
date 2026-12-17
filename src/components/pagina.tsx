import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";

export function Pagina({
  perfil,
  titulo,
  children,
}: {
  perfil?: string | null;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4">
      <nav className="flex flex-wrap items-center gap-4 border-b pb-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/chamados">Chamados</Link>
        {perfil === "ADMIN" && <Link href="/usuarios">Usuários</Link>}
        <div className="ml-auto">
          <LogoutButton />
        </div>
      </nav>
      <h1 className="text-2xl font-semibold">{titulo}</h1>
      {children}
    </div>
  );
}