import { redirect } from "next/navigation";
import { ChamadoForm } from "@/components/chamado-form";
import { Pagina } from "@/components/pagina";
import { criarChamado } from "@/lib/actions";
import { usuarioLogado } from "@/lib/permissoes";

export default async function NovoChamadoPage() {
  const usuario = await usuarioLogado();
  if (usuario.role === "TECNICO") redirect("/chamados");

  return (
    <Pagina perfil={usuario.role} titulo="Novo chamado">
      <ChamadoForm acao={criarChamado} />
    </Pagina>
  );
}