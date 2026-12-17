"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthForm({ modo }: { modo: "login" | "cadastro" }) {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const cadastro = modo === "cadastro";

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const name = String(dados.get("name"));
    const email = String(dados.get("email"));
    const password = String(dados.get("password"));

    let resposta;
    if (cadastro) {
      resposta = await authClient.signUp.email({ name, email, password });
    } else {
      resposta = await authClient.signIn.email({ email, password });
    }

    if (resposta.error) {
      setErro(resposta.error.message ?? "Não foi possível continuar.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{cadastro ? "Criar conta" : "Entrar"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={enviar} className="space-y-4">
            {cadastro && (
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" name="name" required />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" name="password" type="password" minLength={8} required />
            </div>
            {erro && <p className="text-sm text-red-600">{erro}</p>}
            <Button type="submit" className="w-full">
              {cadastro ? "Cadastrar" : "Entrar"}
            </Button>
          </form>
          <Link href={cadastro ? "/login" : "/cadastro"} className="mt-4 block text-center text-sm underline">
            {cadastro ? "Já tenho conta" : "Criar uma conta"} 
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}