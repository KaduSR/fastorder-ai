# FastOrder AI

Aplicação demonstrativa de cardápio digital e pedidos, construída com Next.js 15, React 19, TypeScript, Prisma 6 e PostgreSQL.

## Funcionalidades presentes

- Cardápio por restaurante, com categorias e produtos.
- Página de detalhes do produto e seleção de quantidade.
- Sacola no cliente e resumo do pedido.
- Persistência dos pedidos no PostgreSQL.
- Seleção entre consumo no local e retirada.

> **Escopo atual:** apesar do nome FastOrder AI, esta versão ainda não possui integração com modelo de IA. O foco funcional é o fluxo de cardápio e pedidos. Os dados do restaurante e dos produtos são demonstrativos.

## Desenvolvimento local

Requisitos: Node.js 22+, npm e PostgreSQL.

```bash
cp .env.example .env
npm ci
npx prisma db push
npx prisma db seed
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A rota inicial encaminha para o restaurante de demonstração em `/fastorder-demo`.

## Variáveis de ambiente

Configure `DATABASE_URL` com a URL do PostgreSQL. Não coloque credenciais reais no repositório.

## Banco de dados

O seed cria dados apenas quando a tabela de restaurantes está vazia. Ele não apaga cadastros existentes e pode ser executado novamente com segurança básica.

## Créditos e uso

Este projeto é um estudo adaptado a partir de um material educacional da Fullstack Club Educação. Consulte os termos e permissões do material de origem antes de redistribuir ou usar comercialmente. Não representa parceria com marcas exibidas em materiais de referência.
