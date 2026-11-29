// Canvas code cannot use Tailwind classes, so it reads the active theme colour here.
export function themeColor(name: 'fg' | 'muted' = 'fg', alpha = 1): string {
  if (typeof document === 'undefined') return `rgb(228 222 215 / ${alpha})`
  const channels = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()
  return `rgb(${channels || '228 222 215'} / ${alpha})`
}
