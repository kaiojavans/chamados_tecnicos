# Sistema de Gerenciamento de Chamados

Sistema para controlar chamados de suporte técnico: alguém descreve um problema (computador que não liga, impressora parada, etc.) e a equipe de TI acompanha tudo pelo sistema até resolver.

## Tecnologias

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Better Auth (autenticação)
- PostgreSQL 16
- Prisma 7 (ORM)

## O que o sistema faz

- Criar conta, entrar e sair
- Painel inicial com a contagem de chamados (total, abertos, em andamento e concluídos)
- Criar, ver, editar e excluir chamados
- Status do chamado: aberto, em andamento e concluído
- Filtrar chamados por título, status e prioridade
- Três tipos de usuário, cada um com suas permissões

## Tipos de usuário

- **Solicitante:** abre chamados e só enxerga os que ele mesmo criou.
- **Técnico:** vê os chamados que foram passados para ele e pode atualizar o andamento.
- **Administrador:** vê tudo, passa chamados para os técnicos e muda o tipo dos usuários.

## Como rodar no seu computador

### Pré-requisitos

- Node.js 20.19 ou superior
- Git
- Docker (para subir o banco) ou um PostgreSQL próprio

### 1. Baixar o projeto

```bash
git clone https://github.com/kaiojavans/chamados_tecnicos.git
cd chamados_tecnicos
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Subir o banco de dados

Com Docker:

```bash
docker run --name chamados-db -e POSTGRES_PASSWORD=123456 -e POSTGRES_DB=chamados -p 5432:5432 -d postgres:16
```

Se o container já existir e estiver parado, inicie com `docker start chamados-db`.

Se preferir usar um PostgreSQL próprio, crie um banco chamado `chamados` e ajuste a `DATABASE_URL` no próximo passo.

### 4. Configurar o `.env`

Copie o `.env.example` para `.env` e preencha:

```dotenv
DATABASE_URL="postgresql://postgres:123456@localhost:5432/chamados?schema=public"
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="gerar-com-npx-auth-secret"
```

```bash
npx auth@latest secret
```

### 5. Criar as tabelas no banco

```bash
npx prisma migrate dev
npx prisma generate
```

### 6. Iniciar o sistema

```bash
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Como virar administrador

Quem cria conta entra como solicitante. Para criar o primeiro administrador:

1. Crie uma conta normalmente pela tela de cadastro.
2. No terminal, rode `npx prisma studio`.
3. Abra a tabela `user` e troque o campo `role` da sua conta para `ADMIN`. Clique em salvar.
4. Saia e entre de novo no sistema.

Depois disso, na tela **Usuários**, o administrador pode mudar o tipo das outras contas (por exemplo, promover alguém a técnico).

## Estrutura do projeto

```
prisma/              schema e migrations do banco
src/app/             rotas e páginas (App Router)
src/components/      componentes reutilizáveis
src/components/ui/   componentes do shadcn/ui
src/lib/             auth, prisma, permissões e actions
```
