import Link from 'next/link'

import { navigation } from './navigation'

const socialLinks = [
  { href: 'https://www.instagram.com/thefsrmen/', label: 'Instagram' },
  { href: 'https://x.com/thefishermen_', label: 'X' },
  { href: 'https://www.tiktok.com/@thefsrmen', label: 'TikTok' },
]

const linkClass = 'underline-offset-[6px] hover:text-chalk hover:underline'

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-navy text-muted">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 px-5 py-9 md:flex-row md:px-10 lg:px-14">
        <div>
          <p className="font-semibold text-chalk">Δες το παιχνίδι διαφορετικά.</p>
          <p>Ανεξάρτητη ποδοσφαιρική ανάλυση και scouting.</p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <nav aria-label="Σελίδες" className="flex flex-wrap gap-x-6 gap-y-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Social και email" className="flex flex-wrap gap-x-6 gap-y-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {social.label}
              </a>
            ))}
            <a href="mailto:thefishermen2026@gmail.com" className={linkClass}>
              thefishermen2026@gmail.com
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
