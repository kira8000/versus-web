# Changelog

Mudanças relevantes do `versus-web`, por data de deploy. Formato baseado em
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## 2026-12-08

### Adicionado
- `/r/<id>`: relatório para edital congelado (números do período, continuidade por mês, edições), fora de buscador e com impressão em papel branco.

## 2026-12-07

### Adicionado
- `/mc/<handle>`: página do MC aprovado com campanha, medalhas e histórico; nome do MC aprovado na chave leva à página dele.
- Selo **Verificada / Livre**, faixa AO VIVO e "sobre" na página da batalha; `/b/<slug>` revalida a cada 30 s.

## 2026-11-26

### Adicionado
- Mapa das batalhas na home (MapLibre + OpenFreeMap).

## 2026-11-25

### Adicionado
- Portal público em Next.js com ISR: home, `/b/<slug>` e `/e/<id>`; protótipo antigo preservado em `/legado`.

## 2026-11-04

### Adicionado
- Protótipo Versus Web: chave interativa num `index.html`, histórico no `localStorage` (hoje em `/legado`).
