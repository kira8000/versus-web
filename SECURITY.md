# Segurança

## Como reportar

Encontrou uma falha no portal (página que expõe dado que não devia, injeção de conteúdo, link malicioso)?
**Não abra issue pública.** Use o reporte privado de vulnerabilidade do GitHub
(aba *Security* → *Report a vulnerability*). Descreva o passo a passo e o impacto. Resposta em até 7 dias.

## O que o portal faz para proteger

- Só lê `GET /v1/public/*` do `service-versus`, sem login e sem escrita. A API escolhe os campos por lista positiva; e-mail e CPF nunca chegam aqui.
- Perfil de MC só aparece depois de aprovado; MC no relatório para edital aparece só como contagem.
- `/r/<id>` fica fora de buscador (`noindex`).
