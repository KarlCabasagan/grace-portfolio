import { ArrowRight, ExternalLink, Folder } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { getFeaturedProjects } from '../lib/portfolioUtils'
import { SketchyHeartIcon, SparkleStar } from './KawaiiIcons'

interface ProjectsSectionProps {
  onOpenAllProjects: (selectedProjectId?: string) => void
}

export function ProjectsSection({ onOpenAllProjects }: ProjectsSectionProps) {
  const featured = getFeaturedProjects(PROJECTS)

  const handleCardInspect = (project: ProjectItem) => {
    onOpenAllProjects(project.id)
  }

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-[1140px] px-5 pt-0.5 pb-2.5 sm:px-6 sm:pb-3"
    >
      {/* Header Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6.5 w-6.5 items-center justify-center rounded-lg bg-[#b078f4]/25 text-[var(--accent-soft)]">
            <Folder className="h-4.5 w-4.5 fill-current opacity-85" />
          </div>
          <h2 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
            My Projects
          </h2>
          <SketchyHeartIcon className="h-4.5 w-4.5 text-[var(--accent-soft)] anim-float-gentle" />
        </div>

        <button
          type="button"
          onClick={() => onOpenAllProjects()}
          className="kuromi-pill-outline inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold cursor-pointer"
        >
          <span>View All Projects</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 3 Project Cards + Right Quote/Books/Kuromi Column */}
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[76%_24%] lg:gap-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {featured.map((project) => (
            <article
              key={project.id}
              className="group kuromi-card kuromi-card-interactive flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => handleCardInspect(project)}
                className="relative aspect-[16/8.2] w-full overflow-hidden bg-[#1a0d30] text-left cursor-pointer"
                aria-label={`Inspect ${project.title} details`}
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24133d]/55 via-transparent to-transparent"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between px-3 py-2">
                <div>
                  <h3 className="truncate font-display text-[13.5px] font-bold leading-snug text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-[1.34] text-[var(--text-muted)] line-clamp-2">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1 overflow-hidden">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: 'var(--tag-bg)',
                          borderColor: 'var(--tag-border)',
                          color: 'var(--tag-text)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} repository`}
                      title="View Repository"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--tag-border)] bg-[var(--tag-bg)] text-[var(--tag-text)] transition-colors hover:opacity-85"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCardInspect(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--tag-border)] bg-[var(--tag-bg)] text-[var(--tag-text)] transition-colors hover:opacity-85 cursor-pointer"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Right Decorative Quote Bubble + Books + Thinking Kuromi */}
        <div className="relative flex min-h-[182px] flex-col items-center justify-between px-1">
          <SparkleStar className="self-start h-3.5 w-3.5 text-[var(--text-hand)] anim-sparkle" />

          {/* Hand-drawn quote bubble outline matching reference */}
          <div className="relative w-full max-w-[230px] px-3 py-2 anim-float-gentle">
            <svg
              viewBox="0 0 240 120"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full text-[var(--accent-soft)] opacity-45"
              aria-hidden="true"
            >
              <path
                d="M28 16C78 6 164 8 212 18C228 22 234 45 230 72C226 95 205 104 176 104L184 115L156 105C110 107 52 106 24 96C8 90 6 58 12 34C15 22 20 18 28 16Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <blockquote className="relative z-10 text-center font-hand text-[19px] sm:text-[20px] font-semibold leading-[1.15] text-[var(--text-hand)]">
              &ldquo;Dream big,
              <br />
              code harder,
              <br />
              and never stop
              <br />
              being you. ♡&rdquo;
            </blockquote>
          </div>

          <div className="relative flex w-full items-end justify-between -mt-1">
            <img
              src="/assets/stickers/bow-lavender.png"
              alt=""
              aria-hidden="true"
              className="mb-2 ml-1 w-8 anim-float-gentle drop-shadow-[0_4px_10px_rgba(165,103,238,0.45)]"
              style={{ animationDelay: '0.8s' }}
            />

            <div className="relative flex items-end -space-x-3">
              <img
                src="/assets/stickers/stacked-books.png"
                alt=""
                aria-hidden="true"
                className="w-[68px] drop-shadow-[0_6px_14px_rgba(10,4,22,0.75)]"
              />
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-4 text-[11px] text-[var(--accent-soft)] anim-heart-rise"
                >
                  ♥
                </span>
                <img
                  src="/assets/stickers/kuromi-thinking.png"
                  alt="Cute thinking Kuromi beside stacked books"
                  className="w-[86px] anim-kuromi-bob drop-shadow-[0_8px_16px_rgba(10,4,22,0.8)]"
                  style={{ animationDelay: '0.4s' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
