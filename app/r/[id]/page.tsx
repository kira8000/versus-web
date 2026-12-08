import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getReport, instagramUrl } from '@/lib/api';
import { kindLabel } from '@/lib/mc';
import { dayLabel, metricRows, monthLabel, periodLabel } from '@/lib/report';

// Relatório congelado no servidor: o número não muda, a página pode ficar um dia em cache.
export const revalidate = 86400;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps<'/r/[id]'>): Promise<Metadata> {
  const page = await getReport((await params).id);
  // Link de relatório é de quem recebe: fora de buscador.
  const robots = { index: false, follow: false };
  if (!page) return { title: 'Relatório não encontrado', robots };
  const { organization, period } = page.report;
  return { title: `Relatório ${organization.name} · ${periodLabel(period)}`, robots };
}

export default async function ReportPage({ params }: PageProps<'/r/[id]'>) {
  const page = await getReport((await params).id);
  if (!page) notFound();
  const { organization: org, period, totals, months, editions } = page.report;
  const showChampion = editions.some((e) => 'champion' in e);

  return (
    <main className="wrap report">
      <p className="row">
        <span className="tag">Relatório de atividades</span>
        <span className={org.kind === 'official' ? 'tag tag-verified' : 'tag'}>{kindLabel(org.kind)}</span>
      </p>
      <h1>{org.name}</h1>
      <p>
        {org.city} · {periodLabel(period)}
      </p>
      <p className="row">
        {org.instagram ? (
          <a className="link" href={instagramUrl(org.instagram)} target="_blank" rel="noopener noreferrer">
            @{org.instagram.replace(/^@/, '')}
          </a>
        ) : null}
        {org.slug ? (
          <Link className="link" href={`/b/${org.slug}`}>
            versusproject.vercel.app/b/{org.slug}
          </Link>
        ) : null}
      </p>

      <h2 className="section">Números do período</h2>
      <dl className="metrics">
        {metricRows(totals).map((m) => (
          <div key={m.label} className="metric">
            <dt>{m.label}</dt>
            <dd className="display">{m.value}</dd>
            <dd className="muted">{m.note}</dd>
          </div>
        ))}
      </dl>

      <h2 className="section">Continuidade</h2>
      {months.length === 0 ? (
        <p className="muted">Nenhuma edição registrada no período.</p>
      ) : (
        <ul className="medals">
          {months.map((m) => (
            <li key={m.month} className="tag">
              {`${monthLabel(m.month)} · ${m.editions}`}
            </li>
          ))}
        </ul>
      )}

      {editions.length > 0 ? (
        <>
          <h2 className="section">Edições</h2>
          <div className="table-wrap">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Edição</th>
                  <th>Local</th>
                  <th>MCs</th>
                  <th>Confrontos</th>
                  <th>Presenças</th>
                  {showChampion ? <th>Campeão</th> : null}
                </tr>
              </thead>
              <tbody>
                {editions.map((e, i) => (
                  <tr key={`${e.date}-${i}`}>
                    <td>{dayLabel(e.date)}</td>
                    <td>{e.name}</td>
                    <td>{e.location ?? '—'}</td>
                    <td>{e.mcs}</td>
                    <td>{e.matches}</td>
                    <td>{e.checkIns}</td>
                    {showChampion ? <td>{e.champion ?? '—'}</td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}

      <p className="muted report-foot">
        Dados registrados pelo organizador no app Versus durante cada batalha e congelados em{' '}
        {new Date(page.createdAt).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}.{' '}
        {showChampion
          ? 'MCs aparecem como contagem; só o campeão de cada edição tem o nome publicado.'
          : 'MCs aparecem só como contagem.'}{' '}
        Código do relatório: {page.id}.
      </p>
    </main>
  );
}
