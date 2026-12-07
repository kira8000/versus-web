import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { dateLabel, getMc, instagramUrl, type McSide } from '@/lib/api';
import { phaseLabel } from '@/lib/bracket';
import { medalTitle, recordLine, roundsLine } from '@/lib/mc';

export const revalidate = 300;

// Nenhum pré-gerado: cada perfil aprovado é gerado no primeiro acesso e fica em cache.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps<'/mc/[handle]'>): Promise<Metadata> {
  const page = await getMc((await params).handle);
  if (!page) return { title: 'MC não encontrado' };
  const title = page.mc.stageName;
  const description = recordLine(page.totals);
  return { title, description, openGraph: { title, description } };
}

export default async function McPage({ params }: PageProps<'/mc/[handle]'>) {
  const page = await getMc((await params).handle);
  if (!page) notFound();
  const { mc, achievements, editions, totals } = page;

  return (
    <main className="wrap">
      <p className="row">
        <span className="tag">MC</span>
      </p>
      <h1>{mc.stageName}</h1>
      {mc.instagram ? (
        <p>
          <a className="link" href={instagramUrl(mc.instagram)} target="_blank" rel="noopener noreferrer">
            @{mc.instagram.replace(/^@/, '')}
          </a>
        </p>
      ) : null}
      <p>{recordLine(totals)}</p>
      {totals.roundsWon + totals.roundsLost > 0 ? (
        <p className="muted">{`${totals.roundsPct}% dos rounds vencidos (${totals.roundsWon} de ${totals.roundsWon + totals.roundsLost})`}</p>
      ) : null}

      {achievements.length > 0 ? (
        <>
          <h2 className="section">Medalhas</h2>
          <ul className="medals">
            {achievements.map((a) => (
              <li key={a.code} className="tag">
                {medalTitle(a.code)}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <h2 className="section">Histórico</h2>
      {editions.length === 0 ? <p className="muted">Nenhuma edição concluída ainda.</p> : null}
      <ul className="list">
        {editions.map((e) => (
          <li key={e.editionId} className="card">
            <p className="row">
              <Link className="link" href={`/b/${e.battle.slug}`}>
                {e.battle.name}
              </Link>
              <span className="muted">{dateLabel(e.eventDate)}</span>
            </p>
            <p className="row">
              <Link className="link" href={`/e/${e.editionId}`}>
                {e.name}
              </Link>
              {e.champion ? (
                <strong className="champion">🏆 Campeão</strong>
              ) : e.reached ? (
                <span className="muted">Chegou: {phaseLabel(e.reached)}</span>
              ) : null}
            </p>
            <ul className="list">
              {e.matches.map((m, i) => (
                <li key={`${m.phase}-${i}`} className="row">
                  <span className="muted" style={{ minWidth: 110 }}>
                    {phaseLabel(m.phase)}
                  </span>
                  <span className={m.won ? 'win' : 'lose'}>{`${m.scoreFor} × ${m.scoreAgainst}`}</span>
                  <span>
                    vs <Opponent side={m.opponent} />
                  </span>
                  {roundsLine(m.rounds) ? <span className="muted">{roundsLine(m.rounds)}</span> : null}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}

/** Adversário só vira link se o perfil dele foi aprovado (a API manda handle null caso contrário). */
function Opponent({ side }: { side: McSide }) {
  if (!side.name) return <>—</>;
  return side.handle ? (
    <Link className="link" href={`/mc/${side.handle}`}>
      {side.name}
    </Link>
  ) : (
    <>{side.name}</>
  );
}
