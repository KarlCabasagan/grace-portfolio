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
      className="relative z-10 mx-auto max-w-[1140px] px-5 pt-0.5 pb-2.5 sm:px-6 sm:pb-3"
    >
      {/* Section Heading */}
      <div className="mb-2 flex items-center gap-2">
        <KuromiEmblemIcon className="h-6.5 w-6.5" />
        <h2 className="font-display text-[23px] sm:text-[26px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
          About Me
        </h2>
        <SketchyHeartIcon className="h-4.5 w-4.5 text-[var(--accent-soft)] anim-float-gentle" />
      </div>

      {/* 3-Column Desktop Grid matching reference proportions */}
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[36%_22%_42%] lg:gap-4">
        {/* Column 1: Friendly Bio + Handwritten Let's Be Friends */}
        <div className="flex flex-col">
          <p className="text-[12.5px] leading-[1.5] text-[var(--text-secondary)]">
            {PROFILE.aboutIntroPrefix}
            <strong className="font-extrabold text-[var(--text-primary)]">
              {PROFILE.aboutIntroName}
            </strong>
            {PROFILE.aboutIntroMiddle}
            <span className="font-bold text-[var(--accent-highlight)]">
              {PROFILE.aboutIntroHighlight}
            </span>
          </p>

          <div className="mt-1.5 self-end pr-2 text-right">
            <p className="font-hand text-[21px] font-semibold text-[var(--text-hand)] anim-script-sway inline-block">
              {PROFILE.aboutScript} <span className="text-[16px]">♡</span>
            </p>
            <svg
              viewBox="0 0 130 14"
              fill="none"
              className="ml-auto -mt-1 w-24 h-2.5 text-[var(--accent-soft)] opacity-75"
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
        <div className="kuromi-card rounded-2xl px-4 py-3 space-y-2">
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
              className="flex items-center gap-2.5"
            >
              <InfoRowIcon icon={row.icon} />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[var(--text-muted)]">
                  {row.label}
                </p>
                <p className="text-[12.5px] font-bold leading-snug text-[var(--text-primary)]">
                  {row.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Column 3: Counter-Tilted Manga Collage + Lower Portrait + Kuromi Plush */}
        <div className="relative flex justify-center py-0.5">
          <div className="group relative w-full max-w-[390px]">
            <div className="relative aspect-[16/9] w-full -rotate-[7.5deg] overflow-hidden rounded-[18px] tilted-frame-glow bg-[#1a0d30] transition-transform duration-300 ease-out group-hover:-rotate-[5deg]">
              <img
                src="/assets/backdrops/manga-collage.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-92"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1f0f38]/55 via-transparent to-[#2e1554]/22"
              />
              <img
                src="/assets/portraits/about-grace.webp"
                alt="Grace winking cheerfully"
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
                src="/assets/stickers/kuromi-hug-plush-sitting.png"
                alt="Kuromi plush sticker"
                className="pointer-events-none absolute -bottom-1 left-4 z-20 w-[86px] sm:w-[92px] rotate-[4deg] anim-kuromi-bob drop-shadow-[0_8px_16px_rgba(12,5,24,0.85)]"
                style={{ animationDelay: '0.8s' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
