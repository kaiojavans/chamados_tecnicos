import { notFound } from "next/navigation";
import { ChamadoForm } from "@/components/chamado-form";
import { Pagina } from "@/components/pagina";
import { atualizarChamado } from "@/lib/actions";
import { filtroDoPerfil, usuarioLogado } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";

export default async function EditarPage({ params }: { params: Promise<{ id: string }> }) {
  const usuario = await usuarioLogado();
  const { id } = await params;
  const chamado = await prisma.chamado.findFirst({
    where: { id, ...filtroDoPerfil(usuario) },
  });
  if (!chamado) notFound();

  const tecnicos =
    usuario.role === "ADMIN"
      ? await prisma.user.findMany({ where: { role: "TECNICO" } })
      : undefined;

  return (
    <Pagina perfil={usuario.role} titulo="Editar chamado">
      <ChamadoForm
        acao={atualizarChamado.bind(null, id)}
        chamado={chamado}
        podeMudarStatus={usuario.role !== "SOLICITANTE"}
        tecnicos={tecnicos}
      />
    </Pagina>
  );
}