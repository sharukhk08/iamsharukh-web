import { Bricolage_Grotesque } from 'next/font/google'

// Display font for headings, logo and big numbers. The export keeps its old name
// (and the --font-mona variable) so every page that imports it picks up the new font.
export const monaSans = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mona',
  weight: ['300', '400', '500', '600', '700', '800'],
})
