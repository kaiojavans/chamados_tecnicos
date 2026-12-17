"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CampoSelect({
  name,
  opcoes,
  valor,
}: {
  name: string;
  opcoes: Record<string, string>;
  valor: string;
}) {
  return (
    <Select name={name} defaultValue={valor} items={opcoes}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(opcoes).map(([chave, texto]) => (
          <SelectItem key={chave} value={chave}>
            {texto}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}