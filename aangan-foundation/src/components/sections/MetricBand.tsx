import { stats } from '../../content'
import { Icon } from '../../lib/icons'
import { wrap } from '../../lib/theme'

export function MetricBand({ floating = false }: { floating?: boolean }) {
  return <div className={floating ? 'bg-night pb-8 sm:pb-11' : 'mt-8'}><div className={wrap}>
    <dl className="grid grid-cols-2 overflow-hidden rounded-[1.6rem] border border-[#3b4d37] bg-[linear-gradient(135deg,#1c2c20,#132117_65%,#1b2b1d)] text-cream shadow-[0_14px_30px_-12px_#020a06bb,inset_0_1px_0_#ffffff18] lg:grid-cols-4">
      {stats.map(({ icon, value, label }, index) => <div key={label} className={`group flex min-h-[105px] flex-col items-center justify-center gap-2 px-3 py-4 text-center sm:flex-row sm:gap-4 sm:text-left ${index % 2 === 1 ? 'border-l' : ''} ${index >= 2 ? 'border-t lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''} border-white/15 transition-colors hover:bg-white/5`}>
        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lime/25 bg-lime/10 text-lime transition-colors group-hover:bg-lime group-hover:text-night sm:size-12"><Icon name={icon} size={22} /></span>
        <div className="flex min-w-0 flex-col"><dt className="mt-1 text-sm text-mist">{label}</dt><dd className="-order-1 font-display text-[26px] leading-tight font-extrabold tracking-tight sm:text-[33px]">{value}</dd></div>
      </div>)}
    </dl>
  </div></div>
}
