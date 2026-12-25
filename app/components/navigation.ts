export type NavItem = {
  href: string
  label: string
  children?: { href: string; label: string }[]
}

export const navigation: NavItem[] = [
  {
    href: '/analysis',
    label: 'Analysis',
    children: [
      { href: '/analysis?category=teamAnalysis', label: 'Team analysis' },
      { href: '/analysis?category=matchAnalysis', label: 'Match analysis' },
      { href: '/analysis?category=dataPerformance', label: 'Data & performance' },
    ],
  },
  {
    href: '/scouting',
    label: 'Scouting',
    children: [
      { href: '/scouting/reports', label: 'Scouting reports' },
      { href: '/scouting/player-analysis', label: 'Player analysis' },
      { href: '/scouting/players', label: 'Player profiles' },
    ],
  },
  {
    href: '/recruitment',
    label: 'Recruitment',
    children: [
      { href: '/recruitment/market-opportunities', label: 'Market opportunities' },
    ],
  },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
