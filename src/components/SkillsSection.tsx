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
import { SKILL_TILES, TOOL_LOGOS, type SkillTile } from '../data/portfolio'
import { GamepadIcon, SketchyHeartIcon, SparkleStar, TechLogo } from './KawaiiIcons'

function SkillIcon({ iconName }: { iconName: SkillTile['iconName'] }) {
  const cls =
    'h-7 w-7 text-[#d4b0ff] drop-shadow-[0_0_8px_rgba(196,152,250,0.45)] transition-transform duration-200 group-hover:scale-110'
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
      className="relative z-10 mx-auto max-w-[1140px] px-5 pt-2 pb-5 sm:px-6 sm:pb-6"
    >
      {/* Clean Header matching reference (interactive detail reveals only on hover/focus) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GamepadIcon className="h-5.5 w-6.5" />
          <h2 className="font-display text-[24px] sm:text-[27px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
            My Skills
          </h2>
          <SketchyHeartIcon className="h-5 w-5 text-[var(--accent-soft)] anim-float-gentle" />
        </div>

        <p
          aria-live="polite"
          className={`text-[12px] font-semibold text-[var(--accent-soft)] transition-opacity duration-150 ${
            activeDetail ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {activeDetail ?? ''}
        </p>
      </div>

      {/* 7 Skill Tiles + Tools & Languages Box */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[75%_25%] lg:items-stretch">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {SKILL_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onMouseEnter={() => setHoveredSkill(tile.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              onFocus={() => setHoveredSkill(tile.id)}
              onBlur={() => setHoveredSkill(null)}
              title={tile.detail}
              className="group kuromi-card kuromi-card-interactive flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3 text-center cursor-default focus-visible:outline-none"
            >
              <SkillIcon iconName={tile.iconName} />
              <span className="text-[11px] font-bold leading-tight text-[var(--text-secondary)]">
                {tile.title}
              </span>
            </button>
          ))}
        </div>

        {/* Tools & Languages Card */}
        <div className="kuromi-card flex flex-col justify-between rounded-2xl px-3.5 py-3">
          <div className="flex items-center justify-center gap-1.5">
            <SparkleStar className="h-3 w-3 text-[var(--accent-soft)] anim-sparkle" />
            <h3 className="font-display text-[13px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
              Tools &amp; Languages
            </h3>
          </div>

          <div className="mt-1.5 grid grid-cols-3 place-items-center gap-x-2 gap-y-1.5">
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
                className="flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-115 focus-visible:scale-110 cursor-pointer anim-float-gentle"
                style={{ animationDelay: `${index * 0.35}s`, animationDuration: '5s' }}
              >
                <TechLogo id={tool.id} className="h-7.5 w-7.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
