import assert from 'node:assert/strict';
import { test } from 'node:test';

import { dayLabel, metricRows, monthLabel, periodLabel } from './report.ts';

const totals = {
  editions: 12,
  activeMonths: 10,
  matches: 90,
  uniqueMcs: 48,
  mcsWithProfile: 6,
  newMcs: 31,
  checkIns: 0,
  shareTaps: 3,
};

test('dia e mês do relatório em pt-BR, sem passar por fuso (já vêm em dia local)', () => {
  assert.equal(dayLabel('2025-01-31'), '31/01/2025');
  assert.equal(monthLabel('2025-03'), 'mar/2025');
  assert.equal(monthLabel('2025-12'), 'dez/2025');
  assert.equal(periodLabel({ from: '2025-01-01', to: '2025-12-31' }), '01/01/2025 a 31/12/2025');
});

test('métricas na ordem do edital (continuidade, alcance, revelação), com singular e plural', () => {
  const rows = metricRows(totals);
  assert.deepEqual(
    rows.map((r) => [r.label, r.value]),
    [
      ['Edições realizadas', '12'],
      ['Meses com batalha', '10'],
      ['Confrontos disputados', '90'],
      ['MCs diferentes', '48'],
      ['MCs estreando na batalha', '31'],
      ['MCs com perfil no Versus', '6'],
      ['Presenças confirmadas no app', '0'],
      ['Toques em compartilhar resultado', '3'],
    ],
  );
  assert.ok(rows.every((r) => r.note.length > 0));
});

test('presença diz que é piso, não público total', () => {
  const presence = metricRows(totals).find((r) => r.label.startsWith('Presenças'));
  assert.match(presence?.note ?? '', /mínimo/i);
});

test('sem base para estreias (primeiro ano no Versus): traço e o motivo, nunca zero nem todos', () => {
  const row = metricRows({ ...totals, newMcs: null }).find((r) => r.label === 'MCs estreando na batalha');
  assert.equal(row?.value, '—');
  assert.match(row?.note ?? '', /começou neste período/);
});
