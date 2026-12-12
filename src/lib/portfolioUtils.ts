import type {
  NavSectionId,
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../data/portfolio'

export function getFeaturedProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects.filter((project) => project.featured).slice(0, 3)
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects
  }
  return projects.filter((project) => project.category === category)
}

export interface ProjectLink {
  href: string
  label: string
}

const PROJECT_LINK_FIELDS: ReadonlyArray<{
  key: keyof Pick<
    ProjectItem,
    'liveUrl' | 'githubUrl' | 'hacksterUrl' | 'demoUrl' | 'figmaUrl' | 'docsUrl'
  >
  label: string
}> = [
  { key: 'liveUrl', label: 'Live App' },
  { key: 'githubUrl', label: 'GitHub' },
  { key: 'hacksterUrl', label: 'Hackster' },
  { key: 'demoUrl', label: 'Video Demo' },
  { key: 'figmaUrl', label: 'Figma' },
  { key: 'docsUrl', label: 'Docs' },
]

export function getProjectLinks(project: ProjectItem): ProjectLink[] {
  const links: ProjectLink[] = []
  for (const field of PROJECT_LINK_FIELDS) {
    const href = project[field.key]
    if (href) {
      links.push({ href, label: field.label })
    }
  }
  return links
}

export function getPrimaryProjectLink(project: ProjectItem): ProjectLink | null {
  return getProjectLinks(project)[0] ?? null
}

export function getProjectCategoryCounts(
  projects: ProjectItem[],
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    embedded: 0,
    'iot-ai': 0,
    'web-mobile': 0,
  }
  for (const project of projects) {
    counts[project.category] += 1
  }
  return counts
}

export interface MailtoInput {
  to: string
  name: string
  email: string
  message: string
}

export type MailtoResult =
  | { ok: true; href: string }
  | { ok: false; error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function buildMailtoHref(input: MailtoInput): MailtoResult {
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()

  if (!name) {
    return { ok: false, error: 'Please enter your name.' }
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  if (!message) {
    return { ok: false, error: 'Please enter a short message.' }
  }

  const subject = encodeURIComponent(`Portfolio Message from ${name}`)
  const body = encodeURIComponent(
    `Hi Grace,\n\n${message}\n\nFrom: ${name} (${email})`,
  )
  return {
    ok: true,
    href: `mailto:${input.to}?subject=${subject}&body=${body}`,
  }
}

export interface SectionOffset {
  id: NavSectionId
  top: number
}

export function resolveActiveSection(
  offsets: SectionOffset[],
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
): NavSectionId {
  if (offsets.length === 0) {
    return 'home'
  }

  const sorted = [...offsets].sort((a, b) => a.top - b.top)
  if (scrollY + viewportHeight >= documentHeight - 40) {
    return sorted[sorted.length - 1].id
  }

  const anchor = scrollY + Math.min(220, viewportHeight * 0.28)
  let current = sorted[0].id
  for (const section of sorted) {
    if (section.top <= anchor) {
      current = section.id
    } else {
      break
    }
  }
  return current
}

export function resolveInitialTheme(storedValue: string | null): ThemeMode {
  return storedValue === 'pastel' ? 'pastel' : 'dark'
}

export interface ScrollSpyLock {
  target: NavSectionId
  expiresAt: number
}

export function isScrollSpyLocked(
  lock: ScrollSpyLock | null,
  now: number,
): boolean {
  return lock !== null && now < lock.expiresAt
}
