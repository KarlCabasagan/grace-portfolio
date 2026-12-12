import { useEffect, useRef, useState } from 'react'
import { Award, Briefcase, ExternalLink, FolderKanban, GraduationCap, X } from 'lucide-react'
import {
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP,
  PROFILE,
  PROJECT_CATEGORY_META,
  PROJECTS,
  SEMINARS,
  type ProjectCategory,
} from '../data/portfolio'
import { useModalPresence } from '../hooks/useModalPresence'
import {
  filterProjectsByCategory,
  getProjectCategoryCounts,
  getProjectLinks,
} from '../lib/portfolioUtils'

interface ProjectsCvModalProps {
  open: boolean
  initialProjectId?: string | null
  onClose: () => void
}

type ModalTab = 'projects' | 'experience' | 'leadership'

const CATEGORY_COUNTS = getProjectCategoryCounts(PROJECTS)

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: `All (${CATEGORY_COUNTS.all})` },
  {
    id: 'embedded',
    label: `${PROJECT_CATEGORY_META.embedded.label} (${CATEGORY_COUNTS.embedded})`,
  },
  {
    id: 'iot-ai',
    label: `${PROJECT_CATEGORY_META['iot-ai'].label} (${CATEGORY_COUNTS['iot-ai']})`,
  },
  {
    id: 'web-mobile',
    label: `${PROJECT_CATEGORY_META['web-mobile'].label} (${CATEGORY_COUNTS['web-mobile']})`,
  },
]

export function ProjectsCvModal({
  open,
  initialProjectId,
  onClose,
}: ProjectsCvModalProps) {
  const [tab, setTab] = useState<ModalTab>('projects')
  const [category, setCategory] = useState<ProjectCategory>('all')
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const { rendered, state } = useModalPresence(open, 200)

  useEffect(() => {
    if (!open) return
    setTab('projects')
    setCategory('all')

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open || !rendered || tab !== 'projects' || !initialProjectId) return
    const container = scrollContainerRef.current
    if (!container) return
    const target = container.querySelector<HTMLElement>(
      `[data-project-id="${initialProjectId}"]`,
    )
    if (!target || typeof target.scrollIntoView !== 'function') return
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      block: 'nearest',
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }, [open, rendered, tab, initialProjectId])

  if (!rendered) return null

  const visibleProjects = filterProjectsByCategory(PROJECTS, category)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        data-state={state}
        onClick={onClose}
        className="modal-backdrop absolute inset-0 bg-[#090314]/80 backdrop-blur-sm"
      />

      <div
        data-state={state}
        className="modal-panel relative z-10 flex max-h-[86vh] w-full max-w-[880px] flex-col overflow-hidden rounded-3xl border border-[#c89cf9]/35 bg-[#1b0e30]/95 shadow-[0_24px_70px_rgba(8,3,20,0.85)] backdrop-blur-xl"
      >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/stickers/kuromi-headphones.webp"
                  alt=""
                  width={248}
                  height={285}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <h2 id="cv-modal-title" className="font-display text-[20px] font-bold text-white">
                    {PROFILE.fullName} — Projects &amp; CV
                  </h2>
                  <p className="text-[12px] text-[#cbb6eb]">
                    {PROFILE.university} &bull; {PROFILE.cgpa}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e4d5f8] transition-colors hover:bg-[#b078f4]/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-6 py-3">
              {[
                { id: 'projects' as const, label: `All Projects (${PROJECTS.length})`, icon: FolderKanban },
                { id: 'experience' as const, label: 'Experience & Education', icon: Briefcase },
                { id: 'leadership' as const, label: 'Leadership & Seminars', icon: Award },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors cursor-pointer ${
                    tab === id
                      ? 'bg-[#b57cf6] text-[#1c0836]'
                      : 'bg-white/5 text-[#d7c4f3] hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {tab === 'projects' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`rounded-full px-3 py-1 text-[11.5px] font-bold border transition-colors cursor-pointer ${
                          category === cat.id
                            ? 'border-[#d6b4fc] bg-[#b078f4]/30 text-white'
                            : 'border-white/10 bg-white/[0.04] text-[#b9a2d8] hover:text-white'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {visibleProjects.map((project) => {
                      const highlighted = initialProjectId === project.id
                      const links = getProjectLinks(project)
                      return (
                        <div
                          key={project.id}
                          data-project-id={project.id}
                          className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                            highlighted
                              ? 'border-[#d6b4fc] bg-[#432a6b]/70'
                              : 'border-white/10 bg-[#2c1b47]/65'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-[15.5px] font-bold leading-snug text-white">
                                {project.title}
                              </h3>
                              <div className="flex shrink-0 items-center gap-1.5">
                                {project.featured && (
                                  <span className="rounded-full border border-[#d6b4fc]/40 bg-[#d6b4fc]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#eedbff]">
                                    Featured
                                  </span>
                                )}
                                <span className="rounded-full bg-[#b078f4]/25 px-2 py-0.5 text-[10px] font-bold uppercase text-[#e4cbfd]">
                                  {PROJECT_CATEGORY_META[project.category].shortLabel}
                                </span>
                              </div>
                            </div>
                            {project.status && (
                              <p className="mt-1 text-[11px] font-semibold text-[#c89cf9]">
                                {project.status}
                              </p>
                            )}
                            <p className="mt-2 text-[12.5px] leading-relaxed text-[#d9c8f2]">
                              {project.fullDesc}
                            </p>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-[#9b65eb]/25 px-2 py-0.5 text-[10.5px] font-bold text-[#dcc0ff]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            {links.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {links.map((link) => (
                                  <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full border border-[#c89cf9]/35 px-2.5 py-1 text-[11px] font-bold text-[#e8d5ff] transition-colors hover:bg-[#b078f4]/30"
                                  >
                                    {link.label} <ExternalLink className="h-3 w-3" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </>
              )}

              {tab === 'experience' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="mb-2.5 flex items-center gap-2 font-display text-[16px] font-bold text-[#e4cbfd]">
                      <Briefcase className="h-4 w-4" /> Work Experience
                    </h3>
                    <div className="space-y-3">
                      {EXPERIENCE.map((exp) => (
                        <div
                          key={exp.role}
                          className="rounded-2xl border border-white/10 bg-[#2c1b47]/65 p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-bold text-white">{exp.role}</h4>
                            <span className="text-[11.5px] font-semibold text-[#c89cf9]">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-[12.5px] font-semibold text-[#b9a2d8]">
                            {exp.company} &bull; {exp.location}
                          </p>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-[12.5px] text-[#e4d5f8]">
                            {exp.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2.5 flex items-center gap-2 font-display text-[16px] font-bold text-[#e4cbfd]">
                      <GraduationCap className="h-4 w-4" /> Education
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {EDUCATION.map((edu) => (
                        <div
                          key={edu.school}
                          className="rounded-2xl border border-white/10 bg-[#2c1b47]/65 p-4"
                        >
                          <h4 className="font-bold text-white">{edu.school}</h4>
                          <p className="mt-1 text-[12.5px] text-[#d9c8f2]">{edu.degree}</p>
                          <p className="mt-1 text-[11.5px] font-semibold text-[#c89cf9]">
                            {edu.honors}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#b9a2d8]">
                            {edu.period} &bull; {edu.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'leadership' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="mb-2.5 font-display text-[16px] font-bold text-[#e4cbfd]">
                      Leadership &amp; Council Roles
                    </h3>
                    <div className="space-y-2.5">
                      {LEADERSHIP.map((item) => (
                        <div
                          key={item.role}
                          className="rounded-2xl border border-white/10 bg-[#2c1b47]/65 p-3.5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-[13.5px] font-bold text-white">{item.role}</h4>
                            <span className="text-[11px] font-semibold text-[#c89cf9]">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-[12px] font-semibold text-[#b9a2d8]">{item.org}</p>
                          <p className="mt-1 text-[12px] text-[#e4d5f8]">{item.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2.5 font-display text-[16px] font-bold text-[#e4cbfd]">
                      Training &amp; Seminars
                    </h3>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SEMINARS.map((sem) => (
                        <div
                          key={sem.title}
                          className="rounded-xl border border-white/10 bg-[#2c1b47]/55 px-3.5 py-2.5"
                        >
                          <p className="text-[12.5px] font-bold text-white">{sem.title}</p>
                          <p className="text-[11px] text-[#b9a2d8]">
                            {sem.organizer} &bull; {sem.date}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
  )
}
