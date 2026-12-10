import { useState } from 'react'
import { ArrowRight, Laptop, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import {
  HeroUnderlineSwoosh,
  SketchyCrownIcon,
  SketchyHeartIcon,
  SparkleStar,
} from './KawaiiIcons'

interface HeroSectionProps {
  onViewProjects: () => void
  onContactMe: () => void
}

export function HeroSection({ onViewProjects, onContactMe }: HeroSectionProps) {
  const [kuromiPop, setKuromiPop] = useState(false)

  const handleKuromiBoop = () => {
    setKuromiPop(true)
    window.setTimeout(() => setKuromiPop(false), 500)
  }

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-[1060px] px-5 pt-7 pb-10 sm:px-7 sm:pt-9 sm:pb-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[49%_51%] lg:gap-4">
        {/* Left Typography & CTAs */}
        <div className="relative z-20 flex flex-col items-start">
          <div className="flex items-center gap-1.5">
            <span className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              Hello, I&apos;m
            </span>
            <SketchyHeartIcon className="h-6 w-6 -rotate-6 text-[var(--accent-soft)] anim-float-gentle" />
          </div>

          {/* Display Headline + Crown + Swoosh */}
          <div className="relative mt-1 inline-block pr-4">
            <h1 className="hero-name-gradient font-display text-[44px] sm:text-[54px] lg:text-[60px] font-bold leading-[1.03] tracking-[-0.02em]">
              {PROFILE.brandName}
            </h1>
            <SketchyCrownIcon className="pointer-events-none absolute -top-5 -right-2 sm:-top-6 sm:-right-4 h-9 w-11 sm:h-11 sm:w-13 anim-crown-rock" />
            <HeroUnderlineSwoosh className="-mt-0.5 w-full h-3.5" />
          </div>

          <p className="mt-1.5 font-display text-[21px] sm:text-[24px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            {PROFILE.fullName}
          </p>

          <p className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
            {PROFILE.degreeLine}
          </p>

          <p className="mt-3 font-serif-italic text-[16.5px] sm:text-[18px] font-medium text-[#e2c2ff]">
            {PROFILE.tagline}{' '}
            <span className="not-italic text-[15px] text-[var(--accent-soft)]">♡</span>
          </p>

          <p className="mt-3 max-w-[405px] text-[14.5px] leading-[1.58] text-[var(--text-secondary)]">
            {PROFILE.heroBio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onViewProjects}
              className="kuromi-pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-extrabold cursor-pointer"
            >
              <Laptop className="h-4 w-4" />
              <span>View My Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onContactMe}
              className="kuromi-pill-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[var(--accent-soft)]" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Center-gap floating stickers matching reference */}
          <img
            src="/assets/stickers/pixel-heart.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute right-3 top-[135px] w-[38px] anim-float-gentle opacity-90 drop-shadow-[0_4px_12px_rgba(165,103,238,0.45)]"
            style={{ animationDelay: '0.6s' }}
          />
          <img
            src="/assets/stickers/bow-outline-purple.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute -right-4 bottom-2 w-[48px] anim-float-gentle opacity-95 drop-shadow-[0_4px_12px_rgba(165,103,238,0.45)]"
            style={{ animationDelay: '1.2s' }}
          />
          <SparkleStar className="pointer-events-none hidden lg:block absolute right-12 top-3 h-4 w-4 text-[#f0e0ff] anim-sparkle" />
          <SparkleStar
            className="pointer-events-none hidden lg:block absolute right-24 top-[220px] h-3 w-3 text-[#d5b4fc] anim-sparkle"
            style={{ animationDelay: '1.5s' }}
          />
        </div>

        {/* Right Tilted Portrait Frame + Room Backdrop + Peeking Kuromi */}
        <div className="relative flex justify-center lg:justify-end pt-3 pb-5 lg:pr-4">
          {/* Handwritten greeting top-right */}
          <p className="pointer-events-none absolute -top-2 right-2 sm:right-0 z-20 font-hand text-[21px] sm:text-[23px] font-semibold text-[#e8d4ff] rotate-[6deg] anim-script-sway">
            Nice to meet you! ♡
          </p>

          {/* Subtle right-side peeking Kuromi poster slip behind main tilted card */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute right-0 top-14 h-[210px] w-[105px] rotate-[10deg] overflow-hidden rounded-2xl border border-[#b886f4]/30 bg-[#2a1746]/80 shadow-lg opacity-85"
          >
            <img
              src="/assets/stickers/kuromi-headphones.png"
              alt=""
              className="mt-6 ml-3 w-20 opacity-90"
            />
          </div>

          {/* Tilted Hero Portrait Card */}
          <div className="group relative w-full max-w-[435px]">
            <div className="relative aspect-[4/3.62] w-full rotate-[7deg] overflow-hidden rounded-[22px] tilted-frame-glow bg-[#1a0d30] transition-transform duration-300 ease-out group-hover:rotate-[5deg]">
              {/* Neon purple room backdrop */}
              <img
                src="/assets/backdrops/hero-room.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center scale-[1.03]"
              />
              {/* Atmospheric purple vignette so Grace blends naturally */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#190b2e]/85 via-transparent to-[#2e1554]/30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_54%_45%,rgba(196,152,250,0.22),transparent_60%)]"
              />

              {/* Grace Cutout Portrait */}
              <img
                src="/assets/portraits/hero-grace.webp"
                alt="Portrait of Mary Grace V. Soronio"
                className="relative z-10 mx-auto mt-auto h-[95%] w-[86%] object-contain object-bottom drop-shadow-[0_0_24px_rgba(176,120,244,0.4)]"
              />
            </div>

            {/* Bottom-right overlapping Peeking Winking Kuromi */}
            <button
              type="button"
              onClick={handleKuromiBoop}
              title="Boop Kuromi!"
              aria-label="Playful winking Kuromi sticker"
              className={`absolute -bottom-7 -right-3 sm:-right-5 z-30 w-[132px] sm:w-[154px] cursor-pointer focus-visible:rounded-2xl transition-transform duration-200 ${
                kuromiPop ? 'scale-110 -translate-y-2' : 'hover:scale-105'
              }`}
            >
              <img
                src="/assets/stickers/kuromi-peek-wink.png"
                alt="Winking Kuromi sticker"
                className="w-full h-auto anim-kuromi-bob drop-shadow-[0_12px_22px_rgba(8,3,20,0.82)]"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
