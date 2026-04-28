# 🐷 Piggy Imports — E-commerce Premium Apple

E-commerce completo inspirado no design da Apple, com captura de leads, simulador de troca inteligente e painel administrativo.

## ⚡ Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **localStorage** como banco simulado (CRM/Leads/Pedidos)

## 📁 Estrutura

```
piggy-imports/
├── app/                    # Páginas (App Router)
│   ├── page.tsx            # HOME estilo Apple Store
│   ├── produtos/           # Listagem + detalhe
│   ├── carrinho/           # Carrinho
│   ├── troca/              # Troca Inteligente (wizard 7 passos)
│   └── admin/              # Painel admin completo
├── components/             # Componentes reutilizáveis
├── context/                # React Contexts (Cart, Admin)
├── data/                   # Mock de produtos e trade-in
├── lib/storage.ts          # Helper localStorage (CRM)
└── public/                 # Imagens (logo, mascote, produtos)
```

## 🚀 Como importar no Lovable

### Opção 1 — Lovable a partir do ZIP

1. Crie um novo projeto no Lovable
2. Use **"Import from GitHub"** ou faça upload da pasta descompactada
3. O Lovable vai detectar o `package.json` e instalar dependências automaticamente

### Opção 2 — Colar arquivo por arquivo

Se preferir colar no chat do Lovable, peça:
> "Crie a estrutura de arquivos abaixo no projeto:" e cole o conteúdo de cada arquivo.

## 🔧 Configuração inicial

Após instalação, **suba os assets em `/public`**:

- `public/logo.png` → logo Piggy Imports
- `public/mascot.png` → mascote (opcional)
- `public/produtos/*.png` → fotos dos produtos (substituem URLs CDN da Apple)

## 🛒 Fluxos principais

### 1. Compra simulada
Home → Produto → Adicionar carrinho → Checkout → Pedido salvo no admin

### 2. Troca Inteligente (captura de lead)
`/troca` → 7 passos → captura email no passo 6 → resultado animado

### 3. Admin/CRM
`/admin/login` → senha **`piggy2026`** → Dashboard, Leads, Pedidos, Produtos, Configurações

## 📊 Painel Admin

Acesso restrito em `/admin`. Funcionalidades:

- **Dashboard** — métricas de leads, conversão, pipeline trade-in, receita
- **Leads/CRM** — tabela completa, filtros, status, exportar CSV, drawer com detalhes
- **Pedidos** — gestão de status (pendente → entregue)
- **Produtos** — editar preços inline, ativar/desativar
- **Configurações** — textos do site, contatos, announcement bar

## 🎨 Identidade visual

- **Cor primária:** `#0F1A2E` (navy)
- **Cor de fundo:** `#F5F5F7` (cinza Apple)
- **Tipografia:** Inter (similar a SF Pro)
- **Estilo:** Apple Store — espaços generosos, tipografia gigante, tiles full-bleed

## ⚠️ Para produção real

`localStorage` salva dados POR DISPOSITIVO/NAVEGADOR. Para CRM real multi-usuário, migre `lib/storage.ts` para **Supabase** (já preparado para isso — só esse arquivo muda).

---

© 2026 Piggy Imports — Importação premium de produtos Apple.
