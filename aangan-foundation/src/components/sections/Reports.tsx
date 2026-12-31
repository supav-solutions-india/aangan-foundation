import { stats } from '../../content'
import { brand } from '../../lib/primitives'
import { Icon } from '../../lib/icons'
import { outline, panel } from '../../lib/theme'

export function Reports() {
  const year = new Date().getFullYear()
  const reports = [
    { period: `${year - 2}–${String(year - 1).slice(-2)}`, label: 'Annual impact report', description: 'A sample overview of our four programs and selected community outcomes.', rows: stats.map(({ label, value }) => [label, value]) },
    { period: `${year - 2}–${String(year - 1).slice(-2)}`, label: 'Financial overview', description: 'An illustrative breakdown of how funds might be allocated across the organization.', rows: [['Program delivery', '76%'], ['Operations and administration', '16%'], ['Fundraising and outreach', '8%']] },
  ]
  return <div className="grid gap-5 md:grid-cols-2">{reports.map(report => <article className={panel} key={report.label}><p className="text-sm font-bold text-forest">Sample report · {report.period}</p><h2 className="mt-2 font-display text-2xl font-semibold">{report.label}</h2><p className="mt-3 leading-7 text-muted">{report.description}</p>
    <details className="mt-4 rounded-md border border-line px-3"><summary className="min-h-11 py-3 text-sm font-bold text-forest">Read sample figures</summary><dl className="grid gap-2 pb-4 text-sm">{report.rows.map(([label, value]) => <div key={label} className="flex items-baseline justify-between gap-3"><dt>{label}</dt><dd className="font-bold">{value}</dd></div>)}</dl></details>
    <a className={`${outline} mt-5`} download={`${report.label.toLowerCase().replaceAll(' ', '-')}.txt`} href={`data:text/plain;charset=utf-8,${encodeURIComponent(`${brand} — ${report.label} (${report.period})\nSample data. Not an audited statement.\n\n${report.rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n`)}`}><Icon name="download" size={18} /> Download sample report <span className="sr-only">: {report.label}</span></a>
  </article>)}</div>
}
