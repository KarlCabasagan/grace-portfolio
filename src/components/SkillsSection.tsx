import { useState } from 'react'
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
import { GamepadIcon, SketchyHeartIcon, SparkleStar, TechLogo } from './KawaiiIcons'

function SkillIcon({ iconName }: { iconName: SkillTile['iconName'] }) {
  const cls =
    'h-8 w-8 text-[#d4b0ff] drop-shadow-[0_0_10px_rgba(196,152,250,0.45)] transition-transform duration-200 group-hover:scale-110'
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

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const [hoveredTool, setHoveredTool] = useState<string | null>(null)

  const activeDetail =
    SKILL_TILES.find((s) => s.id === hoveredSkill)?.detail ??
    TOOL_LOGOS.find((t) => t.id === hoveredTool)?.note ??
    null

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-[1060px] px-5 pt-4 pb-10 sm:px-7 sm:pb-12"
    >
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <GamepadIcon className="h-6 w-7" />
          <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
            My Skills
          </h2>
          <SketchyHeartIcon className="h-5 w-5 text-[var(--accent-soft)] anim-float-gentle" />
        </div>

        <p
          aria-live="polite"
          className="min-h-[20px] text-[12px] font-semibold text-[var(--accent-soft)] transition-opacity duration-150"
        >
          {activeDetail ?? `Full stack: ${EXTRA_TOOLS.slice(0, 5).join(' • ')}`}
        </p>
      </div>

      {/* 7 Skill Tiles + Tools & Languages Box */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[75%_25%] lg:items-stretch">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {SKILL_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onMouseEnter={() => setHoveredSkill(tile.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              onFocus={() => setHoveredSkill(tile.id)}
              onBlur={() => setHoveredSkill(null)}
              title={tile.detail}
              className="group kuromi-card kuromi-card-interactive flex min-h-[112px] flex-col items-center justify-center gap-2.5 rounded-2xl px-2 py-4 text-center cursor-default focus-visible:outline-none"
            >
              <SkillIcon iconName={tile.iconName} />
              <span className="text-[11.5px] font-bold leading-tight text-[var(--text-secondary)]">
                {tile.title}
              </span>
            </button>
          ))}
        </div>

        {/* Tools & Languages Card */}
        <div className="kuromi-card flex flex-col justify-between rounded-2xl px-4 py-3.5">
          <div className="flex items-center justify-center gap-1.5">
            <SparkleStar className="h-3.5 w-3.5 text-[var(--accent-soft)] anim-sparkle" />
            <h3 className="font-display text-[13.5px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
              Tools &amp; Languages
            </h3>
          </div>

          <div className="mt-2.5 grid grid-cols-3 place-items-center gap-x-2 gap-y-2.5">
            {TOOL_LOGOS.map((tool, index) => (
              <button
                key={tool.id}
                type="button"
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                onFocus={() => setHoveredTool(tool.id)}
                onBlur={() => setHoveredTool(null)}
                title={`${tool.name} — ${tool.note}`}
                aria-label={`${tool.name}: ${tool.note}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-115 focus-visible:scale-110 cursor-pointer anim-float-gentle"
                style={{ animationDelay: `${index * 0.35}s`, animationDuration: '5s' }}
              >
                <TechLogo id={tool.id} className="h-8 w-8" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
