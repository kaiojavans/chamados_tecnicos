import Link from "next/link";
import { CampoSelect } from "@/components/campo-select";
import { Pagina } from "@/components/pagina";
import { TabelaChamados } from "@/components/tabela-chamados";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Prioridade, Status } from "@/generated/prisma/client";
import { PRIORIDADES, STATUS } from "@/lib/opcoes";
import { filtroDoPerfil, usuarioLogado } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";

export default async function ChamadosPage({
  searchParams,
}: {
  searchParams: Promise<{ titulo?: string; status?: string; prioridade?: string }>;
}) {
  const usuario = await usuarioLogado();
  const { titulo = "", status = "TODOS", prioridade = "TODAS" } = await searchParams;

  const chamados = await prisma.chamado.findMany({
    where: {
      ...filtroDoPerfil(usuario),
      titulo: { contains: titulo, mode: "insensitive" },
      status: status === "TODOS" ? undefined : (status as Status),
      prioridade: prioridade === "TODAS" ? undefined : (prioridade as Prioridade),
    },
    orderBy: { criadoEm: "desc" },
  });

  return (
    <Pagina perfil={usuario.role} titulo="Chamados">
      {usuario.role !== "TECNICO" && (
        <Link href="/chamados/novo" className={buttonVariants()}>
          Novo chamado
        </Link>
      )}
      <form action="/chamados" className="grid gap-2 sm:grid-cols-4">
        <Input name="titulo" placeholder="Buscar por título" defaultValue={titulo} />
        <CampoSelect name="status" valor={status} opcoes={{ TODOS: "Todos os status", ...STATUS }} />
        <CampoSelect name="prioridade" valor={prioridade} opcoes={{ TODAS: "Todas as prioridades", ...PRIORIDADES }} />
        <Button type="submit" variant="outline">Filtrar</Button>
      </form>
      <TabelaChamados chamados={chamados} />
    </Pagina>
  );
}