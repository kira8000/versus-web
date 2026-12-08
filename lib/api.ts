import type { PublicMatch } from './bracket';
import type { BattleKind } from './mc';
import type { PublicReport } from './report';

/** Só a API pública (sem login). Production por padrão: o portal mostra batalhas reais. */
const API = (process.env.VERSUS_API_URL ?? 'https://service-versus-production.up.railway.app').replace(/\/+$/, '');

/** ISR por tempo: a página pode ficar até 5 min atrás do servidor. */
export const REVALIDATE_SECONDS = 300;
/** Página da batalha: quem chega pelo QR da praça vê o AO VIVO e o resultado novo em até 30 s. */
export const BATTLE_REVALIDATE_SECONDS = 30;

export type PublicOrganization = {
  id: string;
  slug: string;
  name: string;
  city: string;
  address: string | null;
  scheduleText: string | null;
  about: string | null;
  instagram: string | null;
  kind: BattleKind;
  latitude: number | null;
  longitude: number | null;
  editionCount: number;
};

export type RankingRow = { rank: number; name: string; points: number; wins: number; wins2x0?: number; titles: number };

export type PublicEditionSummary = {
  id: string;
  name: string;
  eventDate: string;
  formatTarget: string | null;
  champion: string | null;
};

export type PublicOrganizationPage = {
  organization: PublicOrganization;
  /** Palco aberto agora no app do organizador. */
  live: boolean;
  ranking: RankingRow[];
  editions: PublicEditionSummary[];
};

export type PublicEdition = PublicEditionSummary & {
  organization: { slug: string; name: string };
  matches: PublicMatch[];
};

export type McSide = { name: string; handle: string | null };

export type PublicMc = {
  achievements: { code: string; unlockedAt: string }[];
  mc: { id: string; handle: string; stageName: string; instagram: string | null };
  editions: {
    editionId: string;
    name: string;
    eventDate: string;
    battle: { name: string; slug: string };
    champion: boolean;
    reached: string | null;
    matches: {
      phase: string;
      opponent: McSide;
      scoreFor: number;
      scoreAgainst: number;
      won: boolean;
      rounds: ('V' | 'E' | 'D')[] | null;
    }[];
  }[];
  totals: { editions: number; matches: number; wins: number; titles: number; roundsWon: number; roundsLost: number; roundsPct: number };
};

/** null no 404 (a página chama notFound); outro erro sobe para o error boundary. */
async function get<T>(path: string, revalidate = REVALIDATE_SECONDS): Promise<T | null> {
  const res = await fetch(`${API}/v1/public${path}`, { next: { revalidate } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status} em ${path}`);
  return (await res.json()) as T;
}

export const listOrganizations = async () =>
  (await get<{ data: PublicOrganization[] }>('/organizations'))?.data ?? [];

export const getOrganization = (slug: string) =>
  get<PublicOrganizationPage>(`/organizations/${encodeURIComponent(slug)}`, BATTLE_REVALIDATE_SECONDS);

export const getEdition = (id: string) => get<PublicEdition>(`/editions/${encodeURIComponent(id)}`);

export const getMc = (handle: string) => get<PublicMc>(`/mcs/${encodeURIComponent(handle)}`);

/** Relatório congelado: não muda depois de gerado, então o cache pode ser longo. */
export const getReport = (id: string) => get<PublicReport>(`/reports/${encodeURIComponent(id)}`, 86400);

export const instagramUrl = (handle: string) => `https://www.instagram.com/${encodeURIComponent(handle.replace(/^@/, ''))}/`;

export const mapUrl = (org: Pick<PublicOrganization, 'address' | 'city'>) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${org.address}, ${org.city}`)}`;

export const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
