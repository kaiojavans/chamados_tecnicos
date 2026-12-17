"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ExcluirButton({ acao }: { acao: () => Promise<void> }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        Excluir
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirmar exclusão</DialogTitle>
          <DialogDescription>Essa ação não pode ser desfeita.</DialogDescription>
        </DialogHeader>
        <form action={acao}>
          <Button type="submit" variant="destructive">
            Sim, excluir
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}