import { memo } from 'react'
import { ArrowRight, Cpu, Globe, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { useSectionInView } from '../hooks/useSectionInView'
import { SketchyHeartIcon } from './KawaiiIcons'

interface ConnectSectionProps {
  onOpenContact: () => void
  animationsPaused?: boolean
}

function GithubGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.33 4.8-4.56 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

export const ConnectSection = memo(function ConnectSection({
  onOpenContact,
  animationsPaused = false,
}: ConnectSectionProps) {
  const { ref, inView } = useSectionInView(false)

  return (
    <section
      ref={ref}
      id="contact"
      data-anim-paused={animationsPaused || !inView ? 'true' : undefined}
      className="cv-section relative z-10 mx-auto max-w-[1200px] scroll-mt-20 px-6 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14 lg:px-10 lg:pt-28 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:gap-8">
        {/* Left: Heading + Copy + Send a Message CTA */}
        <div className="flex flex-col items-start pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#b078f4]/25 text-[var(--accent-soft)]">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Let&apos;s Connect!
            </h2>
            <SketchyHeartIcon className="h-5.5 w-5.5 text-[var(--accent-soft)] anim-float-gentle" />
          </div>

          <p className="mt-4 max-w-[400px] text-[15px] sm:text-[16px] leading-[1.68] text-[var(--text-secondary)]">
            Feel free to reach out to me! Whether it&apos;s for OJT collaboration,
            embedded systems projects, or just to say hi — I&apos;d love to hear from you!
          </p>

          <button
            type="button"
            onClick={onOpenContact}
            className="kuromi-pill-primary mt-7 inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[14.5px] font-extrabold cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            <span>Send a Message</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Center: Frosted Social Pill Dock */}
        <div className="flex justify-center">
          <div className="kuromi-card inline-flex items-center gap-3 rounded-full px-5 py-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub — MaryGraceSoronio"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c89cf9] text-[#1c0836] shadow-[0_4px_12px_rgba(176,120,244,0.4)] transition-transform duration-150 hover:scale-110 active:scale-95 hover:bg-[#dcbaff]"
            >
              <GithubGlyph />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn — Mary Grace Soronio"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c89cf9] text-[#1c0836] shadow-[0_4px_12px_rgba(176,120,244,0.4)] transition-transform duration-150 hover:scale-110 active:scale-95 hover:bg-[#dcbaff]"
            >
              <Linkedin className="h-5 w-5" />
            </a>

            <a
              href={PROFILE.links.hackster}
              target="_blank"
              rel="noreferrer"
              title="Hackster.io Hardware Projects"
              aria-label="Hackster.io profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c89cf9] text-[#1c0836] shadow-[0_4px_12px_rgba(176,120,244,0.4)] transition-transform duration-150 hover:scale-110 active:scale-95 hover:bg-[#dcbaff]"
            >
              <Cpu className="h-5 w-5" />
            </a>

            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noreferrer"
              title="Live Portfolio Mirror"
              aria-label="Personal portfolio website"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c89cf9] text-[#1c0836] shadow-[0_4px_12px_rgba(176,120,244,0.4)] transition-transform duration-150 hover:scale-110 active:scale-95 hover:bg-[#dcbaff]"
            >
              <Globe className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              title={`Email ${PROFILE.email}`}
              aria-label="Open contact message composer"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c89cf9] text-[#1c0836] shadow-[0_4px_12px_rgba(176,120,244,0.4)] transition-transform duration-150 hover:scale-110 active:scale-95 hover:bg-[#dcbaff] cursor-pointer"
            >
              <Mail className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Right: Hugging Kuromi Grounded on Footer + Rising Hearts + Speech Bubble */}
        <div className="relative flex items-end justify-center lg:justify-end -mb-12 sm:-mb-14 lg:-mb-16">
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-2 text-[14px] text-[var(--accent-highlight)] anim-heart-rise"
            >
              ♥
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 -left-3 text-[12px] text-[var(--text-hand)] anim-heart-rise"
              style={{ animationDelay: '1.1s' }}
            >
              ♥
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-28 text-[11px] text-[var(--accent-primary)] anim-heart-rise"
              style={{ animationDelay: '2.1s' }}
            >
              ♥
            </span>

            <img
              src="/assets/stickers/kuromi-hug-plush-big.webp"
              alt="Winking Kuromi hugging a purple teddy bear"
              width={220}
              height={239}
              loading="lazy"
              decoding="async"
              className="relative z-10 w-[196px] sm:w-[224px] anim-kuromi-snuggle drop-shadow-[0_12px_22px_rgba(8,3,20,0.78)]"
            />

            {/* Speech Bubble */}
            <div className="relative -ml-3 -mt-16 z-20 anim-bubble-float">
              <div
                className="relative rounded-[9999px] px-6 py-3.5 shadow-[0_10px_28px_rgba(126,70,214,0.42)]"
                style={{
                  backgroundColor: 'var(--bg-bubble)',
                  color: 'var(--text-on-bubble)',
                }}
              >
                <p className="font-hand text-[22px] sm:text-[24px] font-bold leading-[1.08] text-center whitespace-nowrap">
                  Thanks for
                  <br />
                  visiting! ♡
                </p>
                <svg
                  viewBox="0 0 22 18"
                  className="absolute -bottom-2.5 left-4 h-4 w-5"
                  style={{ color: 'var(--bg-bubble)' }}
                  aria-hidden="true"
                >
                  <path d="M4 0L0 17L17 7Z" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
