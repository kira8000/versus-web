# Versus Web

Portal público do **Versus**: onde e quando tem batalha de rima, o ranking de cada batalha, a chave de cada edição concluída, a página de cada MC e o relatório para edital, com link para compartilhar.

- **No ar:** https://versusproject.vercel.app/
- **Dados:** API pública do `service-versus` (`/v1/public/*`), sem login.
- Quem organiza usa o app **Versus** (`versus-app`): as batalhas concluídas lá aparecem aqui.

## Sumário

- [Rotas](#rotas)
- [Stack](#stack)
- [Começando](#começando)
- [Scripts](#scripts)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura](#estrutura)
- [Deploy](#deploy)
- [Documentação](#documentação)

## Rotas

| Rota | O que mostra | Cache (ISR) |
|------|--------------|-------------|
| `/` | Mapa e lista das batalhas (nome, cidade, dia e horário, endereço) | 5 min |
| `/b/<slug>` | Batalha: selo Verificada/Livre, AO VIVO, sobre, ranking e edições | 30 s (quem chega pelo QR da praça vê o resultado novo rápido) |
| `/e/<id>` | Edição com a chave (ou lista de confrontos do palco antigo) | 5 min |
| `/mc/<handle>` | MC aprovado: campanha, medalhas e histórico por edição | 5 min |
| `/r/<id>` | Relatório para edital congelado (fora de buscador, imprime em papel branco) | 1 dia |
| `/legado` | Protótipo antigo (parado) | estático |

## Stack

**Next.js 16** (App Router, ISR por tempo) · React 19 · TypeScript · MapLibre GL + OpenFreeMap · testes com `node --test`

## Começando

Pré-requisitos: Node 22.

```bash
npm install
npm run dev -- -p 5178   # http://localhost:5178
```

## Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run check` | Lint + tipos das rotas + `tsc` + testes |
| `npm run build` | Build de produção (confira a tabela de rotas e o Revalidate de cada uma) |
| `npm test` | Testes das regras puras em `lib/` |

## Variáveis de ambiente

| Variável | Uso | Padrão |
|----------|-----|--------|
| `VERSUS_API_URL` | Base da API pública | production do `service-versus` |

Ex.: apontar para o staging para ver edições de teste, ou para `http://localhost:3000` com a API local.

## Estrutura

```
app/          rotas (App Router): page.tsx, b/[slug], e/[id], mc/[handle], r/[id]
lib/          cliente da API e regras puras com teste (chave, mapa, MC, relatório)
public/legado protótipo antigo servido em /legado
docs/         decisões (DECISIONS.md), protótipo antigo, screenshots
```

## Deploy

Vercel, framework **Next.js**. Push na `main` publica em produção; branches e PRs ganham preview. Mudança que depende de rota nova da API entra depois do deploy do `service-versus`.

## Protótipo antigo

O primeiro Versus Web (um `index.html`, chave no navegador com histórico no `localStorage`) parou de evoluir e continua em [`/legado`](https://versusproject.vercel.app/legado), na mesma origem, para ninguém perder o histórico salvo. Documentação dele em [docs/legado/](docs/legado/).

## Documentação

| Documento | Para quê |
|-----------|----------|
| [AGENTS.md](AGENTS.md) | Regras do repositório, invariantes e fluxo de qualidade |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Por que está assim |
| [CHANGELOG.md](CHANGELOG.md) | O que mudou, por data |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Como contribuir |
| [SECURITY.md](SECURITY.md) | Como reportar falha de segurança |

Licença não definida: todos os direitos reservados ao autor até decisão em contrário.
