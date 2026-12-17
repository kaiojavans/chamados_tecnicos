import { CampoSelect } from "@/components/campo-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PRIORIDADES, STATUS } from "@/lib/opcoes";

type Props = {
  acao: (dados: FormData) => Promise<void>;
  chamado?: {
    titulo: string;
    descricao: string;
    prioridade: string;
    status: string;
    tecnicoId: string | null;
  };
  podeMudarStatus?: boolean;
  tecnicos?: { id: string; name: string }[];
};

export function ChamadoForm({ acao, chamado, podeMudarStatus, tecnicos }: Props) {
  const opcoesTecnico: Record<string, string> = { NENHUM: "Sem técnico" };
  tecnicos?.forEach((t) => (opcoesTecnico[t.id] = t.name));

  return (
    <form action={acao} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="titulo">Título</Label>
        <Input id="titulo" name="titulo" defaultValue={chamado?.titulo} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="descricao">Descrição</Label>
        <Textarea id="descricao" name="descricao" defaultValue={chamado?.descricao} required />
      </div>
      <div className="space-y-2">
        <Label>Prioridade</Label>
        <CampoSelect name="prioridade" opcoes={PRIORIDADES} valor={chamado?.prioridade ?? "MEDIA"} />
      </div>
      {chamado && podeMudarStatus && (
        <div className="space-y-2">
          <Label>Status</Label>
          <CampoSelect name="status" opcoes={STATUS} valor={chamado.status} />
        </div>
      )}
      {chamado && tecnicos && (
        <div className="space-y-2">
          <Label>Técnico responsável</Label>
          <CampoSelect name="tecnicoId" opcoes={opcoesTecnico} valor={chamado.tecnicoId ?? "NENHUM"} />
        </div>
      )}
      <Button type="submit">Salvar</Button>
    </form>
  );
}