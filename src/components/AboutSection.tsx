import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { KuromiEmblemIcon, SketchyHeartIcon } from './KawaiiIcons'

function InfoRowIcon({ icon }: { icon: 'cap' | 'calendar' | 'pin' }) {
  const cls = 'h-4.5 w-4.5 text-[var(--accent-soft)] shrink-0'
  switch (icon) {
    case 'cap':
      return <GraduationCap className={cls} />
    case 'calendar':
      return <Calendar className={cls} />
    case 'pin':
      return <MapPin className={cls} />
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[1060px] px-5 pt-4 pb-10 sm:px-7 sm:pb-12"
    >
      {/* Section Heading */}
      <div className="mb-5 flex items-center gap-2.5">
        <KuromiEmblemIcon className="h-7 w-7" />
        <h2 className="font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
          About Me
        </h2>
        <SketchyHeartIcon className="h-5 w-5 text-[var(--accent-soft)] anim-float-gentle" />
      </div>

      {/* 3-Column Desktop Grid: Bio | Info Card | Manga Frame */}
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[36%_22%_42%] lg:gap-5">
        {/* Column 1: Friendly Bio + Handwritten Let's Be Friends */}
        <div className="flex flex-col">
          <p className="text-[14.5px] leading-[1.64] text-[var(--text-secondary)]">
            {PROFILE.aboutIntroPrefix}
            <strong className="font-extrabold text-[var(--text-primary)]">
              {PROFILE.aboutIntroName}
            </strong>
            {PROFILE.aboutIntroMiddle}
            <span className="font-bold text-[var(--accent-highlight)]">
              {PROFILE.aboutIntroHighlight}
            </span>
          </p>

          <div className="mt-3 self-end pr-2 text-right">
            <p className="font-hand text-[24px] font-semibold text-[#d9b8ff] anim-script-sway inline-block">
              {PROFILE.aboutScript} <span className="text-[18px]">♡</span>
            </p>
            <svg
              viewBox="0 0 130 14"
              fill="none"
              className="ml-auto -mt-1 w-28 h-3 text-[#b987f5]/70"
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

        {/* Column 2: Course / Year Level / Location Glass Card */}
        <div className="kuromi-card rounded-2xl p-4 sm:p-4.5 space-y-3.5">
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
              className="flex items-start gap-3"
            >
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#9c63eb]/20 border border-[#c89cf9]/25">
                <InfoRowIcon icon={row.icon} />
              </div>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[var(--text-muted)]">
                  {row.label}
                </p>
                <p className="text-[13.5px] font-bold leading-snug text-[var(--text-primary)]">
                  {row.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Column 3: Counter-Tilted Manga Collage + Lower Portrait + Kuromi Plush */}
        <div className="relative flex justify-center py-2">
          <div className="group relative w-full max-w-[410px]">
            <div className="relative aspect-[16/10.4] w-full -rotate-[7.5deg] overflow-hidden rounded-[18px] tilted-frame-glow bg-[#1a0d30] transition-transform duration-300 ease-out group-hover:-rotate-[5deg]">
              <img
                src="/assets/backdrops/manga-collage.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
              />
              {/* Soft violet edge integration */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1f0f38]/55 via-transparent to-[#2e1554]/20"
              />
              {/* Winking Portrait Cutout */}
              <img
                src="/assets/portraits/about-grace.webp"
                alt="Grace winking cheerfully"
                className="relative z-10 mx-auto mt-auto h-[95%] w-[86%] object-contain object-bottom drop-shadow-[0_0_20px_rgba(162,108,242,0.45)]"
              />
              {/* Kuromi plush nestled in lower-left foreground */}
              <img
                src="/assets/stickers/kuromi-hug-plush-sitting.png"
                alt="Kuromi plush sticker"
                className="pointer-events-none absolute -bottom-1 left-4 z-20 w-[84px] sm:w-[96px] anim-kuromi-bob drop-shadow-[0_8px_16px_rgba(12,5,24,0.8)]"
                style={{ animationDelay: '0.8s' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
