import { memo, useState } from 'react'
import { ArrowRight, Laptop, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import {
  HeroUnderlineSwoosh,
  SketchyCrownIcon,
  SketchyHeartIcon,
  SparkleStar,
} from './KawaiiIcons'

interface HeroSectionProps {
  onViewProjects: () => void
  onContactMe: () => void
  animationsPaused?: boolean
}

export const HeroSection = memo(function HeroSection({
  onViewProjects,
  onContactMe,
  animationsPaused = false,
}: HeroSectionProps) {
  const [kuromiPop, setKuromiPop] = useState(false)
  const { ref, inView } = useSectionInView(true)

  const handleKuromiBoop = () => {
    setKuromiPop(true)
    window.setTimeout(() => setKuromiPop(false), 500)
  }

  return (
    <section
      ref={ref}
      id="home"
      data-anim-paused={animationsPaused || !inView ? 'true' : undefined}
      className="relative z-10 mx-auto flex min-h-[calc(100svh-68px)] lg:min-h-[min(86svh,820px)] max-w-[1200px] items-center scroll-mt-[68px] px-6 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[50%_50%] lg:gap-12">
        {/* Left Typography & CTAs */}
        <div className="relative z-20 flex flex-col items-start">
          <div className="flex items-center gap-2">
            <span className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              Hello, I&apos;m
            </span>
            <SketchyHeartIcon className="h-6 w-6 -rotate-6 text-[var(--accent-soft)] anim-float-gentle" />
          </div>

          {/* Display Headline + Crown + Swoosh */}
          <div className="relative mt-1 inline-block pr-5">
            <h1 className="hero-name-display font-display text-[48px] sm:text-[60px] lg:text-[68px] font-bold leading-[1.03] tracking-[-0.025em]">
              {PROFILE.brandName}
            </h1>
            <SketchyCrownIcon className="pointer-events-none absolute -top-6 -right-3 sm:-top-7 sm:-right-4 h-10 w-12 sm:h-11 sm:w-13 text-[var(--text-hand)] anim-crown-rock" />
            <HeroUnderlineSwoosh className="mt-0.5 w-full h-3.5 sm:h-4" />
          </div>

          <p className="mt-3 font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            {PROFILE.fullName}
          </p>

          <p className="mt-1.5 text-[14px] sm:text-[15px] font-semibold text-[var(--text-muted)]">
            {PROFILE.degreeLine}
          </p>

          <p className="mt-3.5 font-serif-italic text-[18px] sm:text-[20px] font-semibold text-[var(--text-tagline)]">
            {PROFILE.tagline}{' '}
            <span className="not-italic text-[15px] text-[var(--accent-soft)]">♡</span>
          </p>

          <p className="mt-4 max-w-[490px] text-[15px] sm:text-[16px] leading-[1.68] text-[var(--text-secondary)]">
            {PROFILE.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onViewProjects}
              className="kuromi-pill-primary inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[14.5px] font-extrabold cursor-pointer"
            >
              <Laptop className="h-4 w-4" />
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onContactMe}
              className="kuromi-pill-outline inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[14.5px] font-bold cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[var(--accent-soft)]" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Center-gap floating stickers matching reference */}
          <img
            src="/assets/stickers/pixel-heart.webp"
            alt=""
            aria-hidden="true"
            width={88}
            height={77}
            decoding="async"
            className="pointer-events-none hidden lg:block absolute right-0 top-[140px] w-[38px] anim-float-gentle opacity-90 drop-shadow-[0_4px_12px_rgba(165,103,238,0.45)]"
            style={{ animationDelay: '0.6s' }}
          />
          <img
            src="/assets/stickers/bow-outline-purple.webp"
            alt=""
            aria-hidden="true"
            width={125}
            height={101}
            decoding="async"
            className="pointer-events-none hidden lg:block absolute -right-8 bottom-0 w-[56px] anim-float-gentle opacity-95 drop-shadow-[0_4px_12px_rgba(165,103,238,0.5)]"
            style={{ animationDelay: '1.2s' }}
          />
          <SparkleStar className="pointer-events-none hidden lg:block absolute right-6 top-1 h-4.5 w-4.5 text-[var(--text-hand)] anim-sparkle" />
          <SparkleStar
            className="pointer-events-none hidden lg:block absolute right-12 bottom-16 h-3.5 w-3.5 text-[var(--accent-soft)] anim-sparkle"
            style={{ animationDelay: '1.5s' }}
          />
        </div>

        {/* Right Tilted Portrait Frame + Room Backdrop + Layered Collage + Peeking Kuromi */}
        <div className="relative flex justify-center lg:justify-end pt-10 sm:pt-12 lg:pt-8 pb-6 lg:pr-6">
          {/* Atmospheric behind-frame collector & moodboard visual bleed */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-8 lg:-left-20 lg:-right-20 lg:-top-24 lg:-bottom-14 z-0 overflow-hidden"
            style={{
              opacity: 'var(--hero-bleed-opacity)',
              maskImage:
                'radial-gradient(ellipse 62% 58% at 58% 48%, black 14%, rgba(0,0,0,0.42) 44%, transparent 74%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 62% 58% at 58% 48%, black 14%, rgba(0,0,0,0.42) 44%, transparent 74%)',
            }}
          >
            <img
              src="/assets/backdrops/hero-collage-bleed.webp"
              alt=""
              width={960}
              height={720}
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 opacity-32"
              style={{ backgroundColor: 'var(--bg-canvas)' }}
            />
          </div>

          <p className="pointer-events-none absolute -top-1 right-1 sm:-top-2 sm:right-0 lg:-right-2 z-30 font-hand text-[23px] sm:text-[26px] font-semibold leading-[1.02] text-center text-[var(--text-hand)] rotate-[6deg] anim-script-sway">
            Nice to
            <br />
            meet you! ♡
          </p>

          {/* Tilted Hero Portrait Card + Layered Behind-Frame Collage */}
          <div className="group relative w-full max-w-[495px]">
            {/* Subtle back-left offset lilac frosted frame accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -left-3 top-4 z-0 h-[84%] w-[78%] -rotate-[2deg] rounded-[24px] border border-[#d6b4fc]/35 bg-[#2d164e]/75 shadow-[0_14px_30px_rgba(12,4,28,0.45)]"
            />

            {/* Expanded right-side peeking Kuromi & manga art collage card */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -right-3 lg:-right-10 top-10 z-0 h-[250px] w-[165px] rotate-[12deg] overflow-hidden rounded-[22px] border border-[#d6b4fc]/45 bg-[#2a154b]/85 shadow-[0_14px_34px_rgba(12,4,28,0.68)]"
            >
              <img
                src="/assets/backdrops/manga-collage.webp"
                alt=""
                width={1120}
                height={700}
                decoding="async"
                className="h-full w-full object-cover object-center opacity-55 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#6b34b8]/45 via-[#3d1c6e]/35 to-[#1f0d3b]/70" />
              <img
                src="/assets/stickers/kuromi-headphones.webp"
                alt=""
                width={228}
                height={265}
                decoding="async"
                className="absolute right-2 top-4 w-[84px] opacity-95 drop-shadow-[0_6px_12px_rgba(12,4,28,0.65)]"
              />
              <img
                src="/assets/stickers/kuromi-hug-bear-wink.webp"
                alt=""
                width={190}
                height={256}
                decoding="async"
                className="absolute bottom-3 right-3 w-[74px] -rotate-[8deg] opacity-92 drop-shadow-[0_6px_12px_rgba(12,4,28,0.65)]"
              />
              <SparkleStar className="absolute left-4 top-6 h-3.5 w-3.5 text-[#ebd7ff] anim-sparkle" />
            </div>

            <div className="relative z-10 aspect-[4/3.3] w-full rotate-[6deg] transition-transform duration-300 ease-out group-hover:rotate-[4deg]">
              {/* Clipped Room Background & Glowing Frame Border */}
              <div className="absolute inset-0 overflow-hidden rounded-[26px] tilted-frame-glow bg-[#1a0d30]">
                <img
                  src="/assets/backdrops/hero-room.webp"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={768}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02] brightness-[1.06] contrast-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1c0d36]/42 via-transparent to-[#47207c]/18"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(216,180,254,0.22),transparent_58%)]"
                />
                {/* Gentle soft-focus rim vignette keeping shelves and chair crisp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_54%,rgba(22,10,44,0.36)_100%)]"
                />
              </div>

              {/* Grace Cutout Portrait Stage: flush to bottom inner border, open at top for pop-out */}
              <div
                className="pointer-events-none absolute inset-[2px] z-10"
                style={{ clipPath: 'inset(-35% 0 0 0 round 0 0 24px 24px)' }}
              >
                <img
                  src="/assets/portraits/hero-grace.webp"
                  alt="Portrait of Mary Grace V. Soronio"
                  width={900}
                  height={1195}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute bottom-0 left-1/2 z-10 h-[114%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom brightness-[0.95] contrast-[1.04] saturate-[0.97] drop-shadow-[0_0_18px_rgba(118,62,204,0.48)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[20%] bg-gradient-to-t from-[#1a0b30]/46 via-[#251042]/14 to-transparent"
                />
              </div>
            </div>

            {/* Bottom-right overlapping Peeking Winking Kuromi */}
            <button
              type="button"
              onClick={handleKuromiBoop}
              title="Boop Kuromi!"
              aria-label="Playful winking Kuromi sticker"
              className={`absolute -bottom-7 -right-3 sm:-right-5 z-30 w-[138px] sm:w-[162px] cursor-pointer focus-visible:rounded-2xl transition-transform duration-200 active:scale-95 ${
                kuromiPop ? 'scale-110 -translate-y-2' : 'hover:scale-105'
              }`}
            >
              <img
                src="/assets/stickers/kuromi-peek-wink.webp"
                alt="Winking Kuromi sticker"
                width={311}
                height={271}
                decoding="async"
                className="w-full h-auto anim-kuromi-bob drop-shadow-[0_12px_22px_rgba(8,3,20,0.82)]"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
})
