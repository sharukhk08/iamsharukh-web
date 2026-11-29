import { getProjects, type Project } from './projects'

// Real project screenshots used as visuals on service cards and service pages.
// They show examples of my work in a similar field; they are not labelled as
// "built with this service", so no project claims a stack it did not use.
const SERVICE_PROJECTS: Record<string, string[]> = {
  'figma-to-nextjs': ['seamless-agency', 'kobu-studio', 'sinelab'],
  'figma-ui-ux-design': ['kobu-studio', 'shawix-studio', 'circle-square'],
  'saas-dashboard-development': ['argent-ledger', 'stratus-os', 'rivix'],
  'full-stack-web-app-development': ['rivix', 'expoplato', 'hoslip'],
  'ai-automation-n8n': ['leadtailor', 'promptradar', 'boundary-ai'],
  'crm-custom-software-development': ['contractor-plus', 'argent-ledger', 'stratus-os'],
  'ecommerce-app-development': ['warmemacher', 'lounge-life', 'sharin'],
  'react-native-app-development': ['eatsumn', 'hoslip', 'englishyaari'],
  'claude-code-export-cleanup': ['promptradar', 'galen-ai', 'ehko-ai'],
  'ai-built-app-cleanup': ['galen-ai', 'ehko-ai', 'saply'],
  'project-management': ['blockframe', 'rapid-rilief', 'innovaft-learn'],
}

// Up to `count` projects for a service, falling back to the newest projects.
export function serviceProjects(slug: string, count = 3): Project[] {
  const all = getProjects()
  const wanted = (SERVICE_PROJECTS[slug] ?? [])
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is Project => Boolean(p))
  const rest = all.filter((p) => !wanted.includes(p))
  return [...wanted, ...rest].slice(0, count)
}

export function serviceCover(slug: string) {
  return serviceProjects(slug, 1)[0]?.cover
}
