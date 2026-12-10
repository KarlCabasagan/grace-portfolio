import { useEffect, useState, type FormEvent } from 'react'
import { Check, Copy, Mail, Phone, Send, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data/portfolio'
import { buildMailtoHref } from '../lib/portfolioUtils'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null)

  useEffect(() => {
    if (!open) return
    setError(null)
    setSent(false)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const handleCopy = async (kind: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(kind)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // Fallback ignored safely in non-clipboard environments
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = buildMailtoHref({
      to: PROFILE.email,
      name,
      email,
      message,
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    setError(null)
    setSent(true)
    window.location.href = result.href
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#090314]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-[520px] overflow-hidden rounded-3xl border border-[#c89cf9]/35 bg-[#1b0e30]/95 p-6 shadow-[0_24px_70px_rgba(8,3,20,0.85)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/stickers/kuromi-cloud-hug.webp"
                  alt=""
                  width={246}
                  height={274}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <h2 id="contact-modal-title" className="font-display text-[20px] font-bold text-white">
                    Send a Message ♡
                  </h2>
                  <p className="text-[12px] text-[#cbb6eb]">
                    {PROFILE.seeking}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e4d5f8] transition-colors hover:bg-[#b078f4]/30 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Copy Contact Strip */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#2d1a4b]/70 px-3 py-2 text-left text-[11.5px] text-[#e8d5ff] hover:border-[#c89cf9]/40 cursor-pointer"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#c89cf9]" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                {copiedKey === 'email' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#b9a2d8]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#2d1a4b]/70 px-3 py-2 text-left text-[11.5px] text-[#e8d5ff] hover:border-[#c89cf9]/40 cursor-pointer"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#c89cf9]" />
                  <span>{PROFILE.phone}</span>
                </span>
                {copiedKey === 'phone' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#b9a2d8]" />
                )}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label htmlFor="contact-name" className="block text-[12px] font-bold text-[#dcc7f8]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#130824] px-3.5 py-2 text-[13.5px] text-white placeholder:text-[#7e66a3] focus:border-[#c89cf9] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[12px] font-bold text-[#dcc7f8]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#130824] px-3.5 py-2 text-[13.5px] text-white placeholder:text-[#7e66a3] focus:border-[#c89cf9] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[12px] font-bold text-[#dcc7f8]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Grace! Would love to chat about an OJT or IoT collaboration..."
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#130824] px-3.5 py-2 text-[13.5px] text-white placeholder:text-[#7e66a3] focus:border-[#c89cf9] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[12px] font-semibold text-rose-300">
                  {error}
                </p>
              )}

              {sent && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[12px] font-semibold text-emerald-200">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Opening your email client to send directly to Grace!</span>
                </div>
              )}

              <button
                type="submit"
                className="kuromi-pill-primary mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-extrabold cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Compose Email to Grace</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
