import { Pagina } from "@/components/pagina";
import { TabelaChamados } from "@/components/tabela-chamados";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PERFIS } from "@/lib/opcoes";
import { filtroDoPerfil, usuarioLogado } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const usuario = await usuarioLogado();
  const chamados = await prisma.chamado.findMany({
    where: filtroDoPerfil(usuario),
    orderBy: { criadoEm: "desc" },
  });

  const indicadores = [
    { nome: "Total", valor: chamados.length },
    { nome: "Abertos", valor: chamados.filter((c) => c.status === "ABERTO").length },
    { nome: "Em andamento", valor: chamados.filter((c) => c.status === "EM_ANDAMENTO").length },
    { nome: "Concluídos", valor: chamados.filter((c) => c.status === "CONCLUIDO").length },
  ];

  return (
    <Pagina perfil={usuario.role} titulo={`Olá, ${usuario.name}`}>
      <p>Perfil: {PERFIS[usuario.role as keyof typeof PERFIS]}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {indicadores.map((item) => (
          <Card key={item.nome}>
            <CardHeader>
              <CardTitle>{item.nome}</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">{item.valor}</CardContent>
          </Card>
        ))}
      </div>
      <h2 className="text-lg font-semibold">Últimos chamados</h2>
      <TabelaChamados chamados={chamados.slice(0, 5)} />
    </Pagina>
  );
}