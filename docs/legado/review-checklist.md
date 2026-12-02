# Ciclo e checklist — protótipo legado (`public/legado/`)

Só para quem mexer no protótipo em `public/legado/index.html`. O portal (Next.js) segue o
`AGENTS.md` da raiz.

O app é usado ao vivo, no celular, num ambiente barulhento. Um erro aqui trava a batalha ou
apaga a chave no meio do evento.

## Ciclo

1. **Entender (a UX lidera).** O que o operador faz, com quantos toques, e que feedback vê? A
   tarefa respeita [DECISIONS.md](../DECISIONS.md)? Ambiguidade: decisão fundamentada,
   registrada em DECISIONS.
2. **Construir (a Engenharia lidera).** A menor mudança completa, no padrão do `index.html`.
   Lógica nova vem com `console.assert`.
3. **Revisar o próprio diff**, um passe por área, na profundidade da tabela. Achado vira
   correção na hora.
4. **Provar.** Console sem `Assertion failed`. Tela mudada: navegador em 375×812 e 768×1024
   (montar, jogar, empatar, desfazer, recarregar). O que não foi verificado é dito.

| Mudança | Revisão do próprio diff |
|---------|-------------------------|
| Texto, CSS pontual | UX |
| Layout, interação, novo botão | UX + Engenharia |
| `derive()`, `rank()`, IDs, regra da chave ou pontuação | Engenharia (com assert) + UX |
| **Alto risco:** formato do save, chave do `localStorage`, deploy | **as três, completas** |

## UX de palco

1. **Um toque por round.** Nada de confirmação, modal ou tela extra no fluxo ao vivo. Chave,
   Histórico e Ranking são telas cheias, sem modal; a barra inferior é a única navegação:
   HISTÓRICO · VAGAS · CHAVE/HOME · ENCERRAR · RANKING (VAGAS e ENCERRAR abrem uma folha de
   escolha, fora do fluxo do round). Undo/redo ficam no botão flutuante da chave. Ação
   destrutiva (recomeçar sem salvar) é vermelha e pede escolha explícita.
2. **Feedback imediato:** vaga iluminada, MC pousando na vaga, bolinha pulsando, cor (verde =
   vence, vermelho = perde), vencedor subindo, barra ao segurar. Respeite `prefers-reduced-motion`.
3. **Alvos de toque ≥ 48px** (nome, lateral do colchete, carta, undo/redo). Legível a 1 braço de
   distância. Contraste ≥ 4.5:1. Estado nunca só por cor: bolinhas e 👑 reforçam.
4. **Flexibilidade:** sem ordem obrigatória; qualquer vaga vazia aceita um MC (repescagem);
   todo erro volta com undo.
5. **Sem ruído:** nada de placeholder, traço ou caixa que não seja o galho.

## Engenharia

1. Estado mínimo: `events` (`place` · `round` · `draw`) + `cursor`. `view()` faz o replay até o
   cursor; placar vem de `derive(view(s))` e ranking de `rank(history)`, ambas puras. Nunca
   salve placar ou ranking.
2. Sem dependência, sem build e sem dividir o arquivo sem registro em DECISIONS.
3. Casos de borda: vaga vazia, nome só com espaços, nome longo, desfazer depois de avanço,
   toque duplo, `pointercancel`, teclado do celular abrindo (`resize` com foco).
4. Um teste por regra nova.

## Dados/Plataforma

1. **Save:** mudou o formato → chave nova (`versus-web:vN`) + migração da anterior + teste.
   Nunca sobrescreva um save válido com um inválido.
2. `localStorage` sempre dentro de `try/catch` (modo privado).
3. Safe-area do iOS, `100dvh`, rolagem horizontal visível, sem zoom indevido no foco.
4. Deploy: push na `main` = produção (Vercel). Push só com o OK de quem pediu.

## Saída da revisão

Achados do mais grave ao menos grave: trecho, área, risco concreto e a correção aplicada. Sem
achados: uma linha por área revisada.
