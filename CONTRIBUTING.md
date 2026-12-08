# Como contribuir

O fluxo completo (risco, testes, revisão e "antes de concluir") está no [AGENTS.md](AGENTS.md).
Resumo:

1. Respeite os invariantes do AGENTS.md: o portal só lê a API pública, nunca desenha chave inválida e não mexe no save do `/legado`.
2. Lógica nova fica em `lib/` com teste em `lib/*.test.mts`, escrito antes do código.
3. `npm run check` e `npm run build` verdes; tela nova vista em 375 px e 768 px.
4. Decisão durável: uma linha em [docs/DECISIONS.md](docs/DECISIONS.md).
5. Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/) em pt-BR, com o porquê no corpo.
6. Abra PR a partir de uma branch (`feat/…`, `fix/…`, `docs/…`) com o template. Merge na `main` publica em produção.

Este repositório é público: nada de segredo, token, e-mail ou dado pessoal em código, issue ou PR.
