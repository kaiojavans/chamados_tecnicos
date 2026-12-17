import Link from "next/link";
import { notFound } from "next/navigation";
import { ExcluirButton } from "@/components/excluir-button";
import { Pagina } from "@/components/pagina";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { excluirChamado } from "@/lib/actions";
import { PRIORIDADES, STATUS } from "@/lib/opcoes";
import { filtroDoPerfil, usuarioLogado } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";

export default async function DetalhePage({ params }: { params: Promise<{ id: string }> }) {
  const usuario = await usuarioLogado();
  const { id } = await params;
  const chamado = await prisma.chamado.findFirst({
    where: { id, ...filtroDoPerfil(usuario) },
    include: { solicitante: true, tecnico: true },
  });
  if (!chamado) notFound();

  return (
    <Pagina perfil={usuario.role} titulo={chamado.titulo}>
      <Card>
        <CardContent className="space-y-2">
          <p>{chamado.descricao}</p>
          <p>Status: {STATUS[chamado.status]}</p>
          <p>Prioridade: {PRIORIDADES[chamado.prioridade]}</p>
          <p>Solicitante: {chamado.solicitante.name}</p>
          <p>Técnico: {chamado.tecnico?.name ?? "Não atribuído"}</p>
          <p>Criado em: {chamado.criadoEm.toLocaleDateString("pt-BR")}</p>
        </CardContent>
      </Card>
      <div className="flex gap-2">
        <Link href={`/chamados/${id}/editar`} className={buttonVariants()}>
          Editar
        </Link>
        {usuario.role !== "TECNICO" && <ExcluirButton acao={excluirChamado.bind(null, id)} />}
      </div>
    </Pagina>
  );
}