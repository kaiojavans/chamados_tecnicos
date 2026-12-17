import { redirect } from "next/navigation";
import { CampoSelect } from "@/components/campo-select";
import { ExcluirButton } from "@/components/excluir-button";
import { Pagina } from "@/components/pagina";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { alterarPerfil, excluirUsuario } from "@/lib/actions";
import { PERFIS } from "@/lib/opcoes";
import { usuarioLogado } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";

export default async function UsuariosPage() {
  const usuario = await usuarioLogado();
  if (usuario.role !== "ADMIN") redirect("/dashboard");

  const usuarios = await prisma.user.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { chamadosAbertos: true } } },
  });

  return (
    <Pagina perfil={usuario.role} titulo="Usuários">
      {usuarios.map((u) => (
        <Card key={u.id}>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium">{u.name}</p>
              <p className="text-sm">{u.email}</p>
            </div>
            {u.id !== usuario.id && (
              <div className="flex flex-wrap gap-2">
                <form action={alterarPerfil.bind(null, u.id)} className="flex gap-2">
                  <CampoSelect key={u.role} name="role" opcoes={PERFIS} valor={u.role} />
                  <Button type="submit" variant="outline">Salvar</Button>
                </form>
                {u._count.chamadosAbertos === 0 && <ExcluirButton acao={excluirUsuario.bind(null, u.id)} />}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </Pagina>
  );
}