import { memo } from 'react'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import { KuromiEmblemIcon, SketchyHeartIcon } from './KawaiiIcons'

function InfoRowIcon({ icon }: { icon: 'cap' | 'calendar' | 'pin' }) {
  const cls = 'h-5 w-5 text-[var(--accent-soft)] shrink-0'
  switch (icon) {
    case 'cap':
      return <GraduationCap className={cls} />
    case 'calendar':
      return <Calendar className={cls} />
    case 'pin':
      return <MapPin className={cls} />
  }
}

interface AboutSectionProps {
  animationsPaused?: boolean
}

export const AboutSection = memo(function AboutSection({ animationsPaused = false }: AboutSectionProps) {
  const { ref, inView } = useSectionInView(false)

  return (
    <section
      ref={ref}
      id="about"
      data-anim-paused={animationsPaused || !inView ? 'true' : undefined}
      className="cv-section relative z-10 mx-auto max-w-[1200px] scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Section Heading */}
      <div className="mb-10 sm:mb-12 flex items-center gap-3">
        <KuromiEmblemIcon className="h-8 w-8" />
        <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          About Me
        </h2>
        <SketchyHeartIcon className="h-5.5 w-5.5 text-[var(--accent-soft)] anim-float-gentle" />
      </div>

      {/* 3-Column Desktop Grid matching reference proportions */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.78fr_1.14fr] lg:gap-10">
        {/* Column 1: Friendly Bio + Handwritten Let's Be Friends */}
        <div className="flex flex-col">
          <p className="text-[15.5px] sm:text-[16px] leading-[1.72] text-[var(--text-secondary)]">
            {PROFILE.aboutIntroPrefix}
            <strong className="font-extrabold text-[var(--text-primary)]">
              {PROFILE.aboutIntroName}
            </strong>
            {PROFILE.aboutIntroMiddle}
            <span className="font-bold text-[var(--accent-highlight)]">
              {PROFILE.aboutIntroHighlight}
            </span>
          </p>

          <div className="mt-5 self-end pr-2 text-right">
            <p className="font-hand text-[26px] sm:text-[28px] font-semibold text-[var(--text-hand)] anim-script-sway inline-block">
              {PROFILE.aboutScript} <span className="text-[18px]">♡</span>
            </p>
            <svg
              viewBox="0 0 130 14"
              fill="none"
              className="ml-auto -mt-1 w-32 h-3 text-[var(--accent-soft)] opacity-75"
              aria-hidden="true"
            >
              <path
                d="M4 9C38 4 86 3 126 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Column 2: Clean Course / Year Level / Location Glass Card */}
        <div className="kuromi-card rounded-2xl p-6 sm:p-7 space-y-5">
          {PROFILE.infoRows.map((row) => (
            <div
              key={row.label}
              title={
                row.label === 'Location'
                  ? PROFILE.locationDetail
                  : row.label === 'Course'
                    ? `${PROFILE.university} (${PROFILE.cgpa})`
                    : PROFILE.seeking
              }
              className="flex items-center gap-3.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tag-border)] bg-[var(--tag-bg)]">
                <InfoRowIcon icon={row.icon} />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  {row.label}
                </p>
                <p className="mt-0.5 text-[15px] font-bold leading-snug text-[var(--text-primary)]">
                  {row.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Column 3: Counter-Tilted Manga Collage + Lower Portrait + Kuromi Plush */}
        <div className="relative flex justify-center py-2">
          <div className="group relative w-full max-w-[460px]">
            <div className="relative aspect-[16/10] w-full -rotate-[6deg] overflow-hidden rounded-[22px] tilted-frame-glow bg-[#1a0d30] transition-transform duration-300 ease-out group-hover:-rotate-[4deg]">
              <img
                src="/assets/backdrops/manga-collage.webp"
                alt=""
                aria-hidden="true"
                width={1120}
                height={700}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-92"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1f0f38]/55 via-transparent to-[#2e1554]/22"
              />
              <img
                src="/assets/portraits/about-grace.webp"
                alt="Grace winking cheerfully"
                width={960}
                height={765}
                loading="lazy"
                decoding="async"
                className="relative z-10 mx-auto mt-auto h-[98%] w-[94%] object-contain object-bottom brightness-[0.9] contrast-[1.05] drop-shadow-[0_0_16px_rgba(62,28,118,0.65)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_40%,transparent_44%,rgba(22,10,42,0.68)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[26%] bg-gradient-to-t from-[#190a2d]/68 via-transparent to-transparent"
              />
              <img
                src="/assets/stickers/kuromi-hug-plush-sitting.webp"
                alt="Kuromi plush sticker"
                width={216}
                height={232}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute -bottom-1 left-5 z-20 w-[100px] sm:w-[114px] rotate-[4deg] anim-kuromi-bob drop-shadow-[0_8px_16px_rgba(12,5,24,0.85)]"
                style={{ animationDelay: '0.8s' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
