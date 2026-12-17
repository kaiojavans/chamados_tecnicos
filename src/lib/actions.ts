"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Prioridade, Status } from "../generated/prisma/client";
import { filtroDoPerfil, usuarioLogado } from "./permissoes";
import { prisma } from "./prisma";

export async function criarChamado(dados: FormData) {
  const usuario = await usuarioLogado();
  if (usuario.role === "TECNICO") return;

  await prisma.chamado.create({
    data: {
      titulo: String(dados.get("titulo")),
      descricao: String(dados.get("descricao")),
      prioridade: String(dados.get("prioridade")) as Prioridade,
      solicitanteId: usuario.id,
    },
  });
  redirect("/chamados");
}

export async function atualizarChamado(id: string, dados: FormData) {
  const usuario = await usuarioLogado();
  const chamado = await prisma.chamado.findFirst({
    where: { id, ...filtroDoPerfil(usuario) },
  });
  if (!chamado) return;

  const status = dados.get("status");
  const tecnico = dados.get("tecnicoId");

  await prisma.chamado.update({
    where: { id },
    data: {
      titulo: String(dados.get("titulo")),
      descricao: String(dados.get("descricao")),
      prioridade: String(dados.get("prioridade")) as Prioridade,
      status:
        usuario.role !== "SOLICITANTE" && status
          ? (String(status) as Status)
          : undefined,
      tecnicoId:
        usuario.role === "ADMIN" && tecnico
          ? tecnico === "NENHUM"
            ? null
            : String(tecnico)
          : undefined,
    },
  });
  redirect(`/chamados/${id}`);
}

export async function excluirChamado(id: string) {
  const usuario = await usuarioLogado();
  if (usuario.role === "TECNICO") return;

  await prisma.chamado.deleteMany({
    where: { id, ...filtroDoPerfil(usuario) },
  });
  redirect("/chamados");
}

export async function alterarPerfil(id: string, dados: FormData) {
  const usuario = await usuarioLogado();
  if (usuario.role !== "ADMIN" || usuario.id === id) return;

  await prisma.user.update({
    where: { id },
    data: { role: String(dados.get("role")) },
  });
  revalidatePath("/usuarios");
}

export async function excluirUsuario(id: string) {
  const usuario = await usuarioLogado();
  if (usuario.role !== "ADMIN" || usuario.id === id) return;

  await prisma.user.delete({ where: { id } });
  revalidatePath("/usuarios");
}