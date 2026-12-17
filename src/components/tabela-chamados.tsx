import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PRIORIDADES, STATUS } from "@/lib/opcoes";

type Chamado = {
  id: string;
  titulo: string;
  status: keyof typeof STATUS;
  prioridade: keyof typeof PRIORIDADES;
  criadoEm: Date;
};

export function TabelaChamados({ chamados }: { chamados: Chamado[] }) {
  if (chamados.length === 0) return <p>Nenhum chamado encontrado.</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Título</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Prioridade</TableHead>
          <TableHead>Criado em</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {chamados.map((chamado) => (
          <TableRow key={chamado.id}>
            <TableCell>
              <Link href={`/chamados/${chamado.id}`} className="underline">
                {chamado.titulo}
              </Link>
            </TableCell>
            <TableCell>
              <Badge variant="secondary">{STATUS[chamado.status]}</Badge>
            </TableCell>
            <TableCell>{PRIORIDADES[chamado.prioridade]}</TableCell>
            <TableCell>{chamado.criadoEm.toLocaleDateString("pt-BR")}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}