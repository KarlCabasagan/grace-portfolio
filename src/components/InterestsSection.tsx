import { Check, Star } from 'lucide-react'
import { FUN_FACTS, INTERESTS } from '../data/portfolio'
import { SketchyHeartIcon } from './KawaiiIcons'

export function InterestsSection() {
  return (
    <section
      id="interests"
      className="relative z-10 mx-auto max-w-[1140px] px-5 pt-0.5 pb-2.5 sm:px-6 sm:pb-3"
    >
      {/* Header */}
      <div className="mb-2.5 flex items-center gap-2">
        <div className="flex h-6.5 w-6.5 items-center justify-center rounded-lg bg-[#b078f4]/25 text-[var(--accent-soft)]">
          <Star className="h-4.5 w-4.5 fill-current" />
        </div>
        <h2 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
          My Interests
        </h2>
        <SketchyHeartIcon className="h-4.5 w-4.5 text-[var(--accent-soft)] anim-float-gentle" />
      </div>

      {/* 6 Photo Interest Cards + Fun Facts Card */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[75%_25%] lg:items-stretch">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {INTERESTS.map((item) => (
            <div
              key={item.id}
              title={item.subtitle}
              className="group relative flex aspect-[1/0.98] flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[#190d2e] shadow-md transition-transform duration-200 hover:-translate-y-1 hover:border-[var(--border-card-bright)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-108"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#100425]/92 px-1.5 py-1 text-center backdrop-blur-sm">
                <p className="truncate text-[11px] font-bold text-[#f4ecff]">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fun Facts Card */}
        <aside className="kuromi-card flex flex-col justify-center rounded-2xl px-3 py-2.5">
          <h3 className="font-display text-[13.5px] font-bold text-[var(--text-primary)]">
            Fun Facts!
          </h3>
          <ul className="mt-1.5 space-y-1">
            {FUN_FACTS.map((fact) => (
              <li
                key={fact}
                className="flex items-center gap-1.5 text-[11.5px] sm:text-[12px] leading-tight text-[var(--text-secondary)]"
              >
                <Check
                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-soft)]"
                  strokeWidth={2.5}
                />
                <span className="truncate">{fact}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
