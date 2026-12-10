import { memo, useState } from 'react'
import {
  Code2,
  Cpu,
  Database,
  Globe,
  MessageSquare,
  Palette,
  Users,
} from 'lucide-react'
import { EXTRA_TOOLS, SKILL_TILES, TOOL_LOGOS, type SkillTile } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import { GamepadIcon, SketchyHeartIcon, SparkleStar, TechLogo } from './KawaiiIcons'

function SkillIcon({ iconName }: { iconName: SkillTile['iconName'] }) {
  const cls =
    'h-5.5 w-5.5 text-[var(--skill-icon)] transition-transform duration-200 group-hover:scale-110'
  switch (iconName) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.9} />
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.9} />
    case 'globe':
      return <Globe className={cls} strokeWidth={1.9} />
    case 'database':
      return <Database className={cls} strokeWidth={1.9} />
    case 'palette':
      return <Palette className={cls} strokeWidth={1.9} />
    case 'users':
      return <Users className={cls} strokeWidth={1.9} />
    case 'message':
      return <MessageSquare className={cls} strokeWidth={1.9} />
  }
}

const SkillTilesGrid = memo(function SkillTilesGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
      {SKILL_TILES.map((tile, index) => (
        <article
          key={tile.id}
          className={`group kuromi-card kuromi-card-interactive flex items-start gap-4 rounded-2xl p-5 text-left ${
            index === SKILL_TILES.length - 1 ? 'sm:col-span-2' : ''
          }`}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tag-border)] bg-[var(--tag-bg)]">
            <SkillIcon iconName={tile.iconName} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-[16px] font-bold leading-snug text-[var(--text-primary)]">
              {tile.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.5] text-[var(--text-secondary)]">
              {tile.detail}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
})

const HardwareStackChips = memo(function HardwareStackChips() {
  return (
    <div className="border-t border-[var(--border-card)] pt-5">
      <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
        Hardware &amp; Stack
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {EXTRA_TOOLS.map((tool) => (
          <span
            key={tool}
            className="rounded-full border px-2.5 py-1 text-[12px] font-semibold"
            style={{
              backgroundColor: 'var(--tag-bg)',
              borderColor: 'var(--tag-border)',
              color: 'var(--tag-text)',
            }}
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  )
})

interface SkillsSectionProps {
  animationsPaused?: boolean
}

export const SkillsSection = memo(function SkillsSection({ animationsPaused = false }: SkillsSectionProps) {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null)
  const { ref, inView } = useSectionInView(false)

  const activeToolNote =
    TOOL_LOGOS.find((t) => t.id === hoveredTool)?.note ?? null

  return (
    <section
      ref={ref}
      id="skills"
      data-anim-paused={animationsPaused || !inView ? 'true' : undefined}
      className="cv-section relative z-10 mx-auto max-w-[1200px] scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Header Row */}
      <div className="relative mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <GamepadIcon className="h-7 w-8" />
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            My Skills
          </h2>
          <SketchyHeartIcon className="h-5.5 w-5.5 text-[var(--accent-soft)] anim-float-gentle" />
        </div>

        <p
          aria-live="polite"
          className={`hidden sm:block text-[13.5px] font-semibold text-[var(--accent-soft)] transition-opacity duration-150 ${
            activeToolNote ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {activeToolNote ?? ''}
        </p>
      </div>

      {/* 7 Expanded Skill Cards + Enriched Tools & Languages Box */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_370px] lg:items-stretch">
        <SkillTilesGrid />

        {/* Tools & Languages Card */}
        <aside className="kuromi-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2">
              <SparkleStar className="h-4 w-4 text-[var(--accent-soft)] anim-sparkle" />
              <h3 className="font-display text-[18px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                Tools &amp; Languages
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {TOOL_LOGOS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onMouseEnter={() => setHoveredTool(tool.id)}
                  onMouseLeave={() => setHoveredTool(null)}
                  onFocus={() => setHoveredTool(tool.id)}
                  onBlur={() => setHoveredTool(null)}
                  title={`${tool.name} — ${tool.note}`}
                  aria-label={`${tool.name}: ${tool.note}`}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-pill-outline)] px-2.5 py-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <TechLogo id={tool.id} className="h-7 w-7 shrink-0" />
                  <span className="text-[12.5px] font-bold leading-tight text-[var(--text-primary)]">
                    {tool.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <HardwareStackChips />
        </aside>
      </div>
    </section>
  )
})
