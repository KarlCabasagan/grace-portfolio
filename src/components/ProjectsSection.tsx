import { memo } from 'react'
import { ArrowRight, ExternalLink, Folder } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import { getFeaturedProjects, getPrimaryProjectLink } from '../lib/portfolioUtils'
import { SketchyHeartIcon, SparkleStar } from './KawaiiIcons'

interface ProjectsSectionProps {
  onOpenAllProjects: (selectedProjectId?: string) => void
}

export const ProjectsSection = memo(function ProjectsSection({
  onOpenAllProjects,
}: ProjectsSectionProps) {
  const featured = getFeaturedProjects(PROJECTS)
  const sectionRef = useSectionInView(false)

  const handleCardInspect = (project: ProjectItem) => {
    onOpenAllProjects(project.id)
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 mx-auto max-w-[1200px] scroll-mt-[68px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Header Row */}
      <div className="mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#b078f4]/25 text-[var(--accent-soft)]">
            <Folder className="h-5 w-5 fill-current opacity-85" />
          </div>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            My Projects
          </h2>
          <SketchyHeartIcon className="h-5.5 w-5.5 text-[var(--accent-soft)] anim-float-gentle" />
        </div>

        <button
          type="button"
          onClick={() => onOpenAllProjects()}
          className="kuromi-pill-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold cursor-pointer"
        >
          <span>View All Projects</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* 3 Project Cards + Right Quote/Books/Kuromi Column */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1fr_260px] xl:grid-cols-[1fr_280px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((project) => {
            const primaryLink = getPrimaryProjectLink(project)
            return (
              <article
                key={project.id}
                className="group kuromi-card kuromi-card-interactive flex flex-col overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => handleCardInspect(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a0d30] text-left cursor-pointer"
                  aria-label={`Inspect ${project.title} details`}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24133d]/55 via-transparent to-transparent"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div>
                    <h3 className="font-display text-[17px] font-bold leading-snug text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)] line-clamp-3">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-bold"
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

                    {primaryLink ? (
                      <a
                        href={primaryLink.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} ${primaryLink.label}`}
                        title={primaryLink.label}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--tag-border)] bg-[var(--tag-bg)] text-[var(--tag-text)] transition-transform duration-150 hover:opacity-85 active:scale-95"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCardInspect(project)}
                        aria-label={`Inspect ${project.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--tag-border)] bg-[var(--tag-bg)] text-[var(--tag-text)] transition-transform duration-150 hover:opacity-85 active:scale-95 cursor-pointer"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Right Decorative Quote Bubble + Books + Thinking Kuromi */}
        <div className="relative flex flex-col items-center justify-center lg:justify-end gap-3 px-2 py-2 lg:py-0">
          {/* Hand-drawn quote bubble outline matching reference */}
          <div className="relative w-full max-w-[256px] px-5 py-4 anim-float-gentle">
            <SparkleStar className="pointer-events-none absolute -top-3 -left-1 h-4 w-4 text-[var(--text-hand)] anim-sparkle" />
            <svg
              viewBox="0 0 240 120"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full text-[var(--accent-soft)]"
              aria-hidden="true"
            >
              <path
                d="M28 16C78 6 164 8 212 18C228 22 234 45 230 72C226 95 205 104 176 104L184 115L156 105C110 107 52 106 24 96C8 90 6 58 12 34C15 22 20 18 28 16Z"
                fill="var(--bg-card)"
                fillOpacity="0.72"
                stroke="currentColor"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <blockquote className="relative z-10 text-center font-hand text-[21px] sm:text-[23px] font-semibold leading-[1.2] text-[var(--text-hand)]">
              &ldquo;Dream big,
              <br />
              code harder,
              <br />
              and never stop
              <br />
              being you. ♡&rdquo;
            </blockquote>
          </div>

          <div className="relative flex w-full items-end justify-center">
            <img
              src="/assets/stickers/bow-lavender.webp"
              alt=""
              aria-hidden="true"
              width={145}
              height={112}
              loading="lazy"
              decoding="async"
              className="mr-1 mb-1 w-[42px] anim-float-gentle"
              style={{ animationDelay: '0.8s' }}
            />

            <div className="relative flex items-end -space-x-4">
              <img
                src="/assets/stickers/stacked-books.webp"
                alt=""
                aria-hidden="true"
                width={187}
                height={150}
                loading="lazy"
                decoding="async"
                className="w-[87px]"
              />
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-5 text-[12px] text-[var(--accent-soft)] anim-heart-rise"
                >
                  ♥
                </span>
                <img
                  src="/assets/stickers/kuromi-thinking.webp"
                  alt="Cute thinking Kuromi beside stacked books"
                  width={238}
                  height={247}
                  loading="lazy"
                  decoding="async"
                  className="w-[123px] anim-kuromi-bob"
                  style={{ animationDelay: '0.4s' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
