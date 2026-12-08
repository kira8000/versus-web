/** Relatório para edital: rótulos puros. Os números vêm congelados de `GET /v1/public/reports/:id`. */

import type { BattleKind } from './mc.ts';

export type ReportTotals = {
  editions: number;
  activeMonths: number;
  matches: number;
  uniqueMcs: number;
  mcsWithProfile: number;
  /** Null quando a batalha não tem edição registrada antes do período (sem base para estreia). */
  newMcs: number | null;
  checkIns: number;
  shareTaps: number;
};

export type ReportEditionRow = {
  date: string;
  name: string;
  location: string | null;
  mcs: number;
  matches: number;
  checkIns: number;
  /** Só existe quando o organizador pediu os nomes dos campeões. */
  champion?: string | null;
};

export type OrgReport = {
  organization: { name: string; city: string; kind: BattleKind; instagram: string | null; slug: string | null };
  period: { from: string; to: string };
  totals: ReportTotals;
  months: { month: string; editions: number }[];
  editions: ReportEditionRow[];
};

export type PublicReport = { id: string; createdAt: string; report: OrgReport };

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** 'AAAA-MM-DD' → 'DD/MM/AAAA'. O servidor já manda o dia no fuso de São Paulo. */
export const dayLabel = (day: string) => day.split('-').reverse().join('/');

/** 'AAAA-MM' → 'mmm/AAAA'. */
export const monthLabel = (month: string) => {
  const [y, m] = month.split('-');
  return `${MONTHS[Number(m) - 1] ?? m}/${y}`;
};

export const periodLabel = (p: { from: string; to: string }) => `${dayLabel(p.from)} a ${dayLabel(p.to)}`;

export type MetricRow = { label: string; value: string; note: string };

/** Ordem pensada para edital: continuidade, depois alcance, depois revelação de artistas. */
export function metricRows(t: ReportTotals): MetricRow[] {
  const n = (v: number) => v.toLocaleString('pt-BR');
  return [
    { label: 'Edições realizadas', value: n(t.editions), note: 'Batalhas concluídas e registradas no app.' },
    { label: 'Meses com batalha', value: n(t.activeMonths), note: 'Meses do período com ao menos uma edição.' },
    { label: 'Confrontos disputados', value: n(t.matches), note: 'Duelos com dois MCs e resultado.' },
    { label: 'MCs diferentes', value: n(t.uniqueMcs), note: 'Contados pelo nome artístico, sem repetir.' },
    t.newMcs === null
      ? {
          label: 'MCs estreando na batalha',
          value: '—',
          note: 'O registro no Versus começou neste período: ainda não dá para saber quem estreou.',
        }
      : {
          label: 'MCs estreando na batalha',
          value: n(t.newMcs),
          note: 'Primeira vez nesta batalha, segundo o registro no app.',
        },
    { label: 'MCs com perfil no Versus', value: n(t.mcsWithProfile), note: 'MCs que criaram perfil no app.' },
    {
      label: 'Presenças confirmadas no app',
      value: n(t.checkIns),
      note: 'Mínimo: só quem confirmou presença pelo app. O público real é maior.',
    },
    {
      label: 'Toques em compartilhar resultado',
      value: n(t.shareTaps),
      note: 'Vezes que o organizador abriu o compartilhamento do card.',
    },
  ];
}
