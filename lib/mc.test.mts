import assert from 'node:assert/strict';
import { test } from 'node:test';

import { kindLabel, medalTitle, recordLine, roundsLine } from './mc.ts';

test('tipo da batalha usa os nomes da UI (Verificada | Livre), não os do código', () => {
  assert.equal(kindLabel('official'), 'Verificada');
  assert.equal(kindLabel('clandestine'), 'Livre');
});

test('medalha conhecida vira título; código novo da API aparece cru em vez de sumir', () => {
  assert.equal(medalTitle('mc_tchulala'), 'Tchulala');
  assert.equal(medalTitle('mc_champion'), 'Campeão');
  assert.equal(medalTitle('mc_medalha_nova'), 'mc_medalha_nova');
});

test('linha de campanha no singular e no plural', () => {
  assert.equal(
    recordLine({ editions: 1, matches: 1, wins: 1, titles: 1 }),
    '1 edição · 1 vitória em 1 confronto · 1 título',
  );
  assert.equal(
    recordLine({ editions: 3, matches: 5, wins: 2, titles: 0 }),
    '3 edições · 2 vitórias em 5 confrontos',
  );
});

test('rounds: V/E/D por confronto; sem detalhe de rounds (palco antigo) não mostra nada', () => {
  assert.equal(roundsLine(['V', 'E', 'V']), 'V E V');
  assert.equal(roundsLine(null), null);
  assert.equal(roundsLine([]), null);
});
