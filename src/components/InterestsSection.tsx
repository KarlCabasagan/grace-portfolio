import { memo } from 'react'
import { Check, Star } from 'lucide-react'
import { FUN_FACTS, INTERESTS } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import { SketchyHeartIcon } from './KawaiiIcons'

interface InterestsSectionProps {
  animationsPaused?: boolean
}

export const InterestsSection = memo(function InterestsSection({ animationsPaused = false }: InterestsSectionProps) {
  const { ref, inView } = useSectionInView(false)

  return (
    <section
      ref={ref}
      id="interests"
      data-anim-paused={animationsPaused || !inView ? 'true' : undefined}
      className="cv-section relative z-10 mx-auto max-w-[1200px] scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Header */}
      <div className="mb-10 sm:mb-12 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#b078f4]/25 text-[var(--accent-soft)]">
          <Star className="h-5 w-5 fill-current" />
        </div>
        <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          My Interests
        </h2>
        <SketchyHeartIcon className="h-5.5 w-5.5 text-[var(--accent-soft)] anim-float-gentle" />
      </div>

      {/* 3x2 Photo Interest Gallery + Fun Facts Card */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_330px] xl:grid-cols-[1fr_360px] lg:items-stretch">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {INTERESTS.map((item) => (
            <div
              key={item.id}
              className="group relative flex aspect-[4/3] flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[#190d2e] shadow-md transition-transform duration-200 hover:-translate-y-1 hover:border-[var(--border-card-bright)]"
            >
              <img
                src={item.image}
                alt={item.title}
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-108"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100425]/96 via-[#100425]/76 to-transparent px-4 pt-9 pb-3.5 text-left">
                <p className="text-[15px] font-bold leading-snug text-[#ffffff]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-[#e4d5f8]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fun Facts Card */}
        <aside className="kuromi-card flex flex-col justify-center rounded-2xl p-6 sm:p-7">
          <h3 className="font-display text-[20px] sm:text-[22px] font-bold text-[var(--text-primary)]">
            Fun Facts!
          </h3>
          <ul className="mt-5 space-y-4">
            {FUN_FACTS.map((fact) => (
              <li
                key={fact}
                className="flex items-start gap-3 text-[14px] sm:text-[14.5px] leading-[1.5] text-[var(--text-secondary)]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--tag-border)] bg-[var(--tag-bg)]">
                  <Check
                    className="h-3.5 w-3.5 text-[var(--accent-soft)]"
                    strokeWidth={2.5}
                  />
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
})
