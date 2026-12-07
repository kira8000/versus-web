/** Rótulos do perfil público do MC. Títulos iguais aos de `versus-app/src/domain/achievements.ts`. */

export type BattleKind = 'official' | 'clandestine';

/** Código e API seguem `official | clandestine`; a UI fala Verificada | Livre (decisão de 07/12/2026). */
export const kindLabel = (kind: BattleKind) => (kind === 'official' ? 'Verificada' : 'Livre');

const MEDALS: Record<string, string> = {
  mc_first_battle: 'Primeira batalha',
  mc_first_win: 'Primeira vitória',
  mc_tchulala: 'Tchulala',
  mc_champion: 'Campeão',
  mc_two_titles: 'Bicampeão',
  mc_ten_battles: '10 batalhas',
  mc_three_battles: 'Rodou a cena',
  mc_undefeated: 'Invicto',
  mc_repechage_champion: 'Repescado campeão',
};

export const medalTitle = (code: string) => MEDALS[code] ?? code;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function recordLine(t: { editions: number; matches: number; wins: number; titles: number }) {
  const parts = [
    plural(t.editions, 'edição', 'edições'),
    `${plural(t.wins, 'vitória', 'vitórias')} em ${plural(t.matches, 'confronto', 'confrontos')}`,
  ];
  if (t.titles > 0) parts.push(plural(t.titles, 'título', 'títulos'));
  return parts.join(' · ');
}

export const roundsLine = (rounds: readonly ('V' | 'E' | 'D')[] | null) =>
  rounds && rounds.length > 0 ? rounds.join(' ') : null;
